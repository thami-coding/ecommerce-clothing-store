import Breadcrumbs from "../../ui/breadcrumbs";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Breadcrumbs />
      <div>{children}</div>
    </div>
  );
}
