package com.thesaddamsyed.authify.service;

import com.thesaddamsyed.authify.entity.UserEntity;
import com.thesaddamsyed.authify.io.ProfileRequest;
import com.thesaddamsyed.authify.io.ProfileResponse;
import com.thesaddamsyed.authify.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

@Service
@RequiredArgsConstructor
public class ProfileServiceImpl implements ProfileService{

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    @Override
    public ProfileResponse createProfile(ProfileRequest request){
        UserEntity newProfile = convertToUserEntity(request);
        if(!userRepository.existsByEmail(request.getEmail())) {
            newProfile = userRepository.save(newProfile);
            return convertToProfileResponse(newProfile);
        }

        throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already exists");

    }

    @Override
    public ProfileResponse getProfile(String email) {
        UserEntity existingUser = userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
        return convertToProfileResponse(existingUser);
    }

    @Override
    public void sendResetOtp(String email) {
        UserEntity existingUser = userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found : " + email));

        //Generate 6 digit OTP
        String otp = String.valueOf(ThreadLocalRandom.current().nextInt(100000, 1000000));

        Long expiryTime = System.currentTimeMillis() + (15 * 60 * 1000);

        existingUser.setResetOtp(otp);
        existingUser.setResetOtpExpireAt(expiryTime);

        userRepository.save(existingUser);

        try{
            emailService.sendResetOtpEmail(existingUser.getEmail(), otp);
        } catch (Exception e) {
            throw new RuntimeException("Unable to send Reset OTP");
        }
    }

    @Override
    public void resetPassword(String newPassword, String otp, String email) {
        UserEntity existingUser = userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("user not found : " + email));
        if (existingUser.getResetOtp() == null || !otp.equals(existingUser.getResetOtp()) ) {
            throw new RuntimeException("Invalid OTP.");
        }

        if (System.currentTimeMillis() > existingUser.getResetOtpExpireAt()) {
            throw new RuntimeException("OTP Expired.");
        }

        existingUser.setPassword(passwordEncoder.encode(newPassword));
        existingUser.setResetOtp(null);
        existingUser.setResetOtpExpireAt(0L);

        userRepository.save(existingUser);


    }

    @Override
    public void sendVerificationOtp(String email) {
        UserEntity existingUser = userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
        if (existingUser.getIsAccountVerified() != null && existingUser.getIsAccountVerified()) {
            return;
        }
        //Generate 6 digit OTP
        String otp = String.valueOf(ThreadLocalRandom.current().nextInt(100000, 1000000));

        //24 hours time limit
        Long expiryTime = System.currentTimeMillis() + (24 * 60  * 60 * 1000);

        existingUser.setVerifyOtp(otp);
        existingUser.setVerifyOtpExpireAt(expiryTime);

        userRepository.save(existingUser);

        try{
            emailService.sendVerifyOtpEmail(existingUser.getEmail(), otp);
        } catch (Exception e) {
            throw new RuntimeException("Unable to send Verification OTP");
        }

    }

    @Override
    public void verifyOtp(String email, String otp) {
        UserEntity existingUserEntity = userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));

        if (existingUserEntity.getVerifyOtp() == null || !existingUserEntity.getVerifyOtp().equals(otp)) {
            throw new RuntimeException("Invalid Verfication OTP");
        }

        if (existingUserEntity.getVerifyOtpExpireAt() < System.currentTimeMillis()) {
            throw new RuntimeException("Verification OTP Expired");
        }

        existingUserEntity.setIsAccountVerified(true);
        existingUserEntity.setVerifyOtp(null);
        existingUserEntity.setVerifyOtpExpireAt(0L);

        userRepository.save(existingUserEntity);
    }


    private UserEntity convertToUserEntity(ProfileRequest request) {
        return UserEntity.builder().email(request.getEmail())
                .userId(UUID.randomUUID().toString())
                .name(request.getName())
                .password(passwordEncoder.encode(request.getPassword()))
                .isAccountVerified(false)
                .resetOtpExpireAt(0L)
                .verifyOtp(null)
                .verifyOtpExpireAt(0L)
                .resetOtp(null)
                .build();
    }

    private ProfileResponse convertToProfileResponse(UserEntity newProfile) {
        return ProfileResponse.builder()
                .name(newProfile.getName())
                .email(newProfile.getEmail())
                .userId(newProfile.getUserId())
                .isAccountVerified(newProfile.getIsAccountVerified())
                .build();
    }
}
