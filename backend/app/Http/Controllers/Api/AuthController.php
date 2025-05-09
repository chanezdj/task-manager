<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RefreshTokenRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;

use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    /**
     * User registration
     */
    public function register(RegisterRequest $request): JsonResponse
    {
       // Log::info("data",$request->all());
        $userData = $request->validated();
        
        $user = User::create($userData);

        $response = Http::asForm()->post(env('APP_URL') . '/oauth/token', [
            'grant_type' => 'password',
            'client_id' => env('PASSPORT_PASSWORD_CLIENT_ID'),
            'client_secret' => env('PASSPORT_PASSWORD_SECRET'),
            'username' => $userData['email'],
            'password' => $userData['password'],
            'scope' => '',
        ]);

        if (!$response->successful()) {
            return response()->json([
                'success' => false,
                'statusCode' => 401,
                'message' => 'Failed to generate token.',
                'error' => $response->json()
            ], 401);
        }

        return response()->json([
            'success' => true,
            'statusCode' => 201,
            'message' => 'User has been registered successfully.',
            'data' => [
                'user' => new UserResource($user),
                'token' => $response->json(),
            ],
        ], 201);
    }

    /**
     * Login user
     */
    public function login(LoginRequest $request): JsonResponse
    {
        if (!Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
            return response()->json([
                'success' => false,
                'statusCode' => 401,
                'message' => 'Email or password is incorrect.',
                'errors' => 'Unauthorized',
            ], 401);
        }

        $user = Auth::user();

        $response = Http::asForm()->post(env('APP_URL') . '/oauth/token', [
            'grant_type' => 'password',
            'client_id' => env('PASSPORT_PASSWORD_CLIENT_ID'),
            'client_secret' => env('PASSPORT_PASSWORD_SECRET'),
            'username' => $request->email,
            'password' => $request->password,
            'scope' => '',
        ]);

        if (!$response->successful()) {
            return response()->json([
                'success' => false,
                'statusCode' => 401,
                'message' => 'Failed to generate token.',
                'error' => $response->json()
            ], 401);
        }

        return response()->json([
            'success' => true,
            'statusCode' => 200,
            'message' => 'User has been logged in successfully.',
            'data' => [
                'user' => new UserResource($user),
                'token' => $response->json(),
            ],
        ], 200);
    }




    /**
     * Get authenticated user
     */
    // public function me(): JsonResponse
    // {
    //     return response()->json([
    //         'success' => true,
    //         'statusCode' => 200,
    //         'message' => 'Authenticated user info.',
    //         'data' => new UserResource(Auth::user()),
    //     ], 200);
    // }

    /**
     * Refresh token
     */
    public function refreshToken(RefreshTokenRequest $request): JsonResponse
    {
        $response = Http::asForm()->post(env('APP_URL') . '/oauth/token', [
            'grant_type' => 'refresh_token',
            'refresh_token' => $request->refresh_token,
            'client_id' => env('PASSPORT_PASSWORD_CLIENT_ID'),
            'client_secret' => env('PASSPORT_PASSWORD_SECRET'),
            'scope' => '',
        ]);

        $data = $response->json();

        if (!$response->successful()) {
            return response()->json([
                'success' => false,
                'statusCode' => 401,
                'message' => 'Failed to refresh token.',
                'error' => $data
            ], 401);
        }

        return response()->json([
            'success' => true,
            'statusCode' => 200,
            'message' => 'Token refreshed successfully.',
            'data' => [
                'access_token' => $data['access_token'],
                'refresh_token' => $data['refresh_token'],
                'expires_in' => $data['expires_in']
            ],
        ], 200);
    }

    public function me() {
        
        $user = Auth::guard('api')->user();
    
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }
        $user = User::with('service')->find($user->id);
    
        return response()->json(new UserResource($user)); 
    }

    
    public function updateProfile(UserRequest $request)
    {
    $user = Auth::user();
    $data = $request->validated();

  

    $user->update($data);

    return response()->json([
        'success' => true,
        'message' => 'Profile updated successfully.',
        'data' => new UserResource($user),
    ]);
    }
    
    /**
     * Logout user (Revoke token)
     */
    public function logout(): JsonResponse
    {
        $user = Auth::user();

        if ($user) {
            $user->tokens()->delete();

            return response()->json([
                'success' => true,
                'statusCode' => 200,
                'message' => 'User logged out successfully.',
            ], 200);
        }

        return response()->json([
            'success' => false,
            'statusCode' => 401,
            'message' => 'Unauthorized.',
        ], 401);
    }
}
