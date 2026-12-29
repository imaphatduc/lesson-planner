import type { FormEvent, PropsWithChildren } from "react";

import { Form } from "react-router";

interface Props {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

const FormWrapper = ({ onSubmit, children }: PropsWithChildren<Props>) => {
  return <Form onSubmit={onSubmit}>{children}</Form>;
};

export default FormWrapper;
