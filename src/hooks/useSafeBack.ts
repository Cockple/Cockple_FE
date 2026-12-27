import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

/**
 * 히스토리를 쌓지 않는 뒤로가기.
 *
 * 앱 안에서 이동해 온 경우에는 navigate(-1)로 이전 화면으로 돌아가고,
 * 링크로 바로 들어와 돌아갈 곳이 없으면 fallback 경로로 현재 기록을 교체한다.
 * 뒤로가기/저장 후에 navigate(path)로 새 기록을 push하면
 * 브라우저 뒤로가기 때 방금 나온 화면(예: 수정 페이지)이 다시 뜨는 문제를 막는다.
 */
export const useSafeBack = () => {
  const navigate = useNavigate();

  return useCallback(
    (fallback: string = "/") => {
      const idx = window.history.state?.idx;
      if (typeof idx === "number" && idx > 0) {
        navigate(-1);
      } else {
        navigate(fallback, { replace: true });
      }
    },
    [navigate],
  );
};
