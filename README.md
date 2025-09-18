# Reproduction of Turbopack build errors

When using `next/dynamic` in a dependency in a `package`, Turbopack will fail to build the app, if meta files such as `robots.ts` are importing from the package using `next/dynamic`.

## Reproduction

```bash
pnpm install
pnpm build --filter web
```

## Workaround

Comment out the line `export * from "./test-with-import"` in `packages/test-package/index.ts`. The build now gets further and instead fails on a missing import instead of an internal rust panic error.

## Error

```bash
➜  turbopack-build-error-monorepo-repro git:(main) ✗ pnpm build --filter web

> platzer@ build /Users/herge/Fully/projects/turbopack-build-error-monorepo-repro
> turbo run build "--filter" "web"

turbo 2.5.6

• Packages in scope: web
• Running build in 1 packages
• Remote caching disabled
┌─ web#build > cache miss, executing 7007126e1ec9d765 


> web@0.1.0 build /Users/herge/Fully/projects/turbopack-build-error-monorepo-repro/apps/web
> next build --turbopack

   ▲ Next.js 15.5.0 (Turbopack)

   Creating an optimized production build ...

thread 'tokio-runtime-worker' panicked at crates/next-api/src/dynamic_imports.rs:70:26:
called `Option::unwrap()` on a `None` value
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace

-----
FATAL: An unexpected Turbopack error occurred. A panic log has been written to /var/folders/vh/r5pbsmwn4f37ch9153sj297w000
0gn/T/next-panic-429073751881a9b45a867bcd3c5143c5.log.

To help make Turbopack better, report this error by clicking here.
-----


> Build error occurred
Error [TurbopackInternalError]: Failed to write app endpoint /robots.txt/route

Caused by:
- called `Option::unwrap()` on a `None` value

Debug info:
- Execution of TaskId { id: 2147483650 } transient failed
- Execution of get_all_written_entrypoints_with_issues_operation failed
- Execution of EntrypointsOperation::new failed
- Execution of all_entrypoints_write_to_disk_operation failed
- Execution of Project::emit_all_output_assets failed
- Execution of *emit_assets failed
- Execution of all_assets_from_entries_operation failed
- Execution of *all_assets_from_entries failed
- Execution of output_assets_operation failed
- Execution of <AppEndpoint as Endpoint>::output failed
- Failed to write app endpoint /robots.txt/route
- Execution of AppEndpoint::output failed
- called `Option::unwrap()` on a `None` value
    at <unknown> (TurbopackInternalError: Failed to write app endpoint /robots.txt/route) {
  type: 'TurbopackInternalError',
  location: 'crates/next-api/src/dynamic_imports.rs:70:26'
}
```