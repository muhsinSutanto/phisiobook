export interface IBaseResponse<T>{
     message: string;
     success: boolean;
     messageTitle: string;
     data?: T;
     errors?: Map<string, string>;
     errorServer?: string;
}