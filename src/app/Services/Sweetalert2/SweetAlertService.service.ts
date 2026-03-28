import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon, SweetAlertResult } from 'sweetalert2';

export interface AlertOptions {
  title?: string;
  text?: string;
  icon?: SweetAlertIcon;
  confirmButtonText?: string;
  cancelButtonText?: string;
  showCancelButton?: boolean;
  timer?: number;
  showConfirmButton?: boolean;
  input?:
    | 'text'
    | 'email'
    | 'password'
    | 'number'
    | 'textarea'
    | 'select'
    | 'radio'
    | 'checkbox'
    | 'file';
  inputPlaceholder?: string;
  inputValue?: any;
  preConfirm?: (value: any) => any;
}

@Injectable({
  providedIn: 'root',
})
export class SweetAlertService {
  private defaultConfig = {
    // width: '320px',
    // padding: '0.8rem',
    // allowOutsideClick: true,
    // allowEscapeKey: true,
    // backdrop: true,
    // customClass: {
    //   popup: 'swal-small-popup',
    //   title: 'swal-small-title',
    //   htmlContainer: 'swal-small-content',
    //   confirmButton: 'btn btn-primary btn-sm px-3',
    //   cancelButton: 'btn btn-secondary btn-sm px-3'
    // },
    // buttonsStyling: false
  };

  constructor() {}

  /**
   * Success Alert
   */
  success(
    title: string = 'Success!',
    text: string = '',
    timer: number = 3000,
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title,
      text,
      icon: 'success',
      confirmButtonText: 'OK',
      confirmButtonColor: '#4CAF50',
      timer,
      showConfirmButton: true,
    });
  }

  /**
   * Error Alert
   */
  error(
    title: string = 'Error!',
    text: string = '',
    timer: number = 4000,
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title,
      text,
      icon: 'error',
      confirmButtonText: 'OK',
      confirmButtonColor: '#f44336',
      timer,
      showConfirmButton: true,
    });
  }
  errorAnimation(
    title: string = 'Error!',
    text: string = '',
    timer: number = 4000,
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title,
      text,
      icon: 'error',
      confirmButtonText: 'OK',
      confirmButtonColor: '#f44336',
      timer,
      showConfirmButton: true,
      showClass: {
        popup: `
      animate__animated
      animate__fadeInUp
      animate__faster
    `,
      },
      hideClass: {
        popup: `
      animate__animated
      animate__fadeOutDown
      animate__faster
    `,
      },
    });
  }

  /**
   * Warning Alert
   */
  warning(
    title: string = 'Warning!',
    text: string = '',
    timer: number = 3000,
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title,
      text,
      icon: 'warning',
      confirmButtonText: 'OK',
      confirmButtonColor: '#ff9800',
      timer,
      showConfirmButton: true,
    });
  }

  /**
   * Info Alert
   */
  info(
    title: string = 'Information',
    text: string = '',
    timer: number = 3000,
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title,
      text,
      icon: 'info',
      confirmButtonText: 'OK',
      confirmButtonColor: '#2196F3',
      timer,
      showConfirmButton: true,
    });
  }

  /**
   * Question Alert
   */
  question(
    title: string = 'Question',
    text: string = '',
    timer: number = 3000,
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title,
      text,
      icon: 'question',
      confirmButtonText: 'OK',
      confirmButtonColor: '#9c27b0',
      timer,
      showConfirmButton: true,
    });
  }

  /**
   * Toast Notification (Auto-close, non-intrusive)
   */
  toast(
    title: string,
    icon: SweetAlertIcon = 'success',
    timer: number = 3000,
  ): Promise<SweetAlertResult> {
    const Toast = Swal.mixin({
      ...this.defaultConfig,
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer);
        toast.addEventListener('mouseleave', Swal.resumeTimer);
      },
    });

    return Toast.fire({
      icon,
      title,
    });
  }

  /**
   * Confirm Dialog (Yes/No)
   */
  confirm(
    title: string = 'Are you sure?',
    text: string = 'This action cannot be undone!',
    confirmButtonText: string = 'Yes, proceed!',
    cancelButtonText: string = 'Cancel',
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title,
      text,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText,
      cancelButtonText,
      confirmButtonColor: '#4CAF50',
      cancelButtonColor: '#f44336',
    });
  }

  /**
   * Delete Confirmation
   */
  deleteConfirmation(
    itemName: string = 'this item',
    title: string = 'Delete Confirmation',
    confirmButtonText: string = 'Yes, delete it!',
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title,
      text: `Are you sure you want to delete ${itemName}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText,
      cancelButtonText: 'No, cancel',
      confirmButtonColor: '#f44336',
      cancelButtonColor: '#4CAF50',
    });
  }

  /**
   * Custom Alert with Options
   */
  custom(options: AlertOptions): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title: options.title,
      text: options.text,
      icon: options.icon,
      confirmButtonText: options.confirmButtonText || 'OK',
      cancelButtonText: options.cancelButtonText || 'Cancel',
      showCancelButton: options.showCancelButton || false,
      timer: options.timer,
      showConfirmButton:
        options.showConfirmButton !== undefined
          ? options.showConfirmButton
          : true,
      input: options.input,
      inputPlaceholder: options.inputPlaceholder,
      inputValue: options.inputValue,
      preConfirm: options.preConfirm,
      confirmButtonColor: this.getButtonColor(options.icon),
    });
  }

  /**
   * Form Input Dialog
   */
  inputDialog(
    title: string,
    inputType: 'text' | 'email' | 'password' | 'number' | 'textarea' = 'text',
    placeholder: string = 'Enter value',
    confirmButtonText: string = 'Submit',
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title,
      input: inputType,
      inputPlaceholder: placeholder,
      showCancelButton: true,
      confirmButtonText,
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#4CAF50',
      cancelButtonColor: '#f44336',
      inputValidator: (value) => {
        if (!value) {
          return 'You need to enter a value!';
        }
        return null;
      },
    });
  }

  /**
   * Loading Alert (for async operations)
   */
  loading(
    title: string = 'Please wait...',
    text: string = 'Processing your request',
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      ...this.defaultConfig,
      title,
      text,
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
  }

  /**
   * Close Loading Alert
   */
  closeLoading(): void {
    Swal.close();
  }

  /**
   * Progress/Success Flow
   */
  async showProgress(
    title: string = 'Processing...',
    successMessage: string = 'Completed successfully!',
    errorMessage: string = 'Operation failed!',
  ): Promise<boolean> {
    try {
      await this.loading(title);
      // Simulate async operation - in real scenario, this would be your API call
      // await someAsyncOperation();
      await this.closeLoading();
      await this.success(successMessage);
      return true;
    } catch (error) {
      await this.closeLoading();
      await this.error(errorMessage);
      return false;
    }
  }

  /**
   * Get button color based on icon type
   */
  private getButtonColor(icon?: SweetAlertIcon): string {
    switch (icon) {
      case 'success':
        return '#4CAF50';
      case 'error':
        return '#f44336';
      case 'warning':
        return '#ff9800';
      case 'info':
        return '#2196F3';
      case 'question':
        return '#9c27b0';
      default:
        return '#3085d6';
    }
  }

  /**
   * Auto-close Alert (for quick notifications)
   */
  autoClose(
    title: string,
    icon: SweetAlertIcon = 'success',
    timer: number = 2000,
  ): Promise<SweetAlertResult> {
    return Swal.fire({
      title,
      icon,
      timer,
      showConfirmButton: false,
      toast: true,
      position: 'top-end',
    });
  }
}
