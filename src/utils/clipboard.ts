export interface CopyEmailOptions {
  buttonId: string;
  labelId: string;
  copyIconId: string;
  checkIconId: string;
  copiedText: string;
  resetDelayMs?: number;
}

export function bindCopyEmailButton({
  buttonId,
  labelId,
  copyIconId,
  checkIconId,
  copiedText,
  resetDelayMs = 1800,
}: CopyEmailOptions): void {
  const button = document.getElementById(buttonId);
  const label = document.getElementById(labelId);
  const copyIcon = document.getElementById(copyIconId);
  const checkIcon = document.getElementById(checkIconId);

  if (!button || !label) return;

  const email = button.getAttribute('data-copy') || '';
  let resetTimer: number | undefined;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = copiedText;
      copyIcon?.classList.add('hidden');
      checkIcon?.classList.remove('hidden');

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        label.textContent = email;
        copyIcon?.classList.remove('hidden');
        checkIcon?.classList.add('hidden');
      }, resetDelayMs);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}
