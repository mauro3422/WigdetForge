/**
 * ClipboardManager - Single Responsibility: Handle clipboard operations and toast notifications
 */
export default class ClipboardManager {
    constructor(toastElementId = 'toast') {
        this.toastElementId = toastElementId;
    }

    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast('¡Código XML copiado!');
            return true;
        } catch (error) {
            console.error('Failed to copy to clipboard:', error);
            this.showToast('Error al copiar', 'error');
            return false;
        }
    }

    async copy(storageId) {
        const storage = document.getElementById(storageId);
        if (!storage) {
            console.warn(`Storage element with ID "${storageId}" not found`);
            return false;
        }
        return await this.copyToClipboard(storage.value);
    }

    showToast(message, type = 'success', duration = 2000) {
        const toast = document.getElementById(this.toastElementId);
        if (!toast) {
            console.warn(`Toast element with ID "${this.toastElementId}" not found`);
            return;
        }

        toast.textContent = message;

        if (type === 'error') {
            toast.classList.add('bg-danger');
            toast.classList.remove('bg-accent');
        } else {
            toast.classList.add('bg-accent');
            toast.classList.remove('bg-danger');
        }

        toast.classList.remove('opacity-0');
        toast.classList.add('opacity-100');

        setTimeout(() => {
            toast.classList.remove('opacity-100');
            toast.classList.add('opacity-0');
        }, duration);
    }
}