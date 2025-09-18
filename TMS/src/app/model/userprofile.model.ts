export interface UserProfileResult {
  fullName: string;
  role: string;
  userName: string;
  emailId: string;
  mobileNo: string;
}

export interface UserProfileResponse {
  response: {
    result: UserProfileResult;
  };
}

export interface ApiResponse {
  response: {
    result: {
      result: UserProfileResult[];
      id: number;
      exception: any;
      status: number;
      isCanceled: boolean;
      isCompleted: boolean;
      isCompletedSuccessfully: boolean;
      creationOptions: number;
      asyncState: any;
      isFaulted: boolean;
    };
  };
}