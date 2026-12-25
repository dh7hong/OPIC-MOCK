/**
 * In-app links skip the browser's "leave this page?" prompt, so the exam
 * marks itself active here and the menu and tabs ask before leaving it.
 */
let active = false;

export function setExamActive(on: boolean): void {
  active = on;
}

/** For a link's onClick: cancels the navigation unless the examinee confirms. */
export function confirmLeave(e: { preventDefault: () => void }): boolean {
  if (!active) return true;
  if (window.confirm("Leave this page? Your answers so far will be lost and nothing will be graded.")) {
    active = false;
    return true;
  }
  e.preventDefault();
  return false;
}
