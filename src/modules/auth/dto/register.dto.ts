import {
    IsEmail,
    IsNotEmpty,
    IsString,
    Matches,
    MaxLength,
    MinLength,
  } from 'class-validator';
  
  export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    firstName: string;
  
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    lastName: string;
  
    @IsEmail()
    email: string;
  
    @IsString()
    @MinLength(8)
    @MaxLength(50)
    @Matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
      {
        message:
          'Password must contain uppercase, lowercase, number and special character.',
      },
    )
    password: string;
  }