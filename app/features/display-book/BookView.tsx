import { use } from "react";

//

import { LessonContext } from "~/contexts";

const BookView = () => {
  const { lesson } = use(LessonContext);

  return (
    <div>
      <img className="w-full rounded-md" src={lesson.image} />
    </div>
  );
};

export default BookView;
