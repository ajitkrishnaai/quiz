import { useCallback } from 'react';

function useShare() {
  const share = useCallback(async ({ title, text, url }) => {
    // Check if Web Share API is supported
    if (navigator.share) {
      try {
        await navigator.share({
          title: title || 'Living Earth Quiz',
          text: text || 'Check out my score!',
          url: url || window.location.href
        });
        return { success: true, method: 'native' };
      } catch (error) {
        // User cancelled or share failed
        if (error.name === 'AbortError') {
          return { success: false, method: 'cancelled' };
        }
        console.error('Share failed:', error);
      }
    }

    // Fallback: Copy to clipboard
    try {
      const shareText = `${text}\n\n${url || window.location.href}`;
      await navigator.clipboard.writeText(shareText);
      return { success: true, method: 'clipboard' };
    } catch (error) {
      console.error('Clipboard fallback failed:', error);
      return { success: false, method: 'failed' };
    }
  }, []);

  const shareScore = useCallback(async (correct, total, brainPower) => {
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

    // Generate fun share text based on score
    let shareText;
    if (percentage >= 90) {
      shareText = `🧠 I just scored ${correct}/${total} (${percentage}%) on Living Earth Quiz! Absolutely crushed it! Think you can beat me? 🔥`;
    } else if (percentage >= 70) {
      shareText = `🧠 I scored ${correct}/${total} (${percentage}%) on Living Earth Quiz! Pretty solid! Can you do better? 💪`;
    } else if (percentage >= 50) {
      shareText = `🧠 I got ${correct}/${total} (${percentage}%) on Living Earth Quiz! It's giving... room for improvement 😅 Try it yourself!`;
    } else {
      shareText = `🧠 Just tried Living Earth Quiz and got ${correct}/${total}. This biology stuff is no joke! Who else wants to try? 📚`;
    }

    if (brainPower > 0) {
      shareText += `\n\n⚡ Brain Power: ${brainPower}`;
    }

    return share({
      title: 'Living Earth Quiz',
      text: shareText,
      url: window.location.origin
    });
  }, [share]);

  // Check if native sharing is available
  const canShare = typeof navigator !== 'undefined' && !!navigator.share;

  return {
    share,
    shareScore,
    canShare
  };
}

export default useShare;
