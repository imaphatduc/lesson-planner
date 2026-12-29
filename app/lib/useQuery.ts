import { useEffect, useState } from "react";

import type { LessonRepositoryInterface } from "~/ports/repositories";

import type {
  lessonMetadataMap,
  stageGroupMetadataMap,
  stageMetadataMap,
} from "~/utils/lib";

export const useQuery = <T>(
  repository: LessonRepositoryInterface<
    typeof lessonMetadataMap,
    typeof stageGroupMetadataMap,
    typeof stageMetadataMap
  >,
  loader: () => Promise<T | undefined>
) => {
  const [state, setState] = useState<T | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      const data = await loader();
      if (!isMounted) return;
      setState(data);
      setIsLoading(false);
    };

    const unsubscribe = repository.subscribe(() => {
      load();
    });

    load();

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [repository, loader]);

  return { state, isLoading };
};
