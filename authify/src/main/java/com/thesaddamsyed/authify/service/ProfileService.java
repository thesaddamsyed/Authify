package com.thesaddamsyed.authify.service;

import com.thesaddamsyed.authify.io.ProfileRequest;
import com.thesaddamsyed.authify.io.ProfileResponse;

public interface ProfileService {

    ProfileResponse createProfile(ProfileRequest request);
    ProfileResponse getProfile(String email);
    void sendResetOtp(String email);
    void resetPassword(String newPassword, String otp, String email);
    void sendVerificationOtp(String email);
    void verifyOtp(String email, String otp);

}
