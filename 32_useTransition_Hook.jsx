const [isPending, startTransition] = useTransition();

startTransition(() => {
  setSearchQuery(input);
});
