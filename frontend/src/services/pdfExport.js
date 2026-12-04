// import { useAnnotation } from "@embedpdf/plugin-annotation/react";

// export async function exportAnnotations(annotationApi) {
//   if (!annotationApi) {
//     throw new Error("Annotation API is not available.");
//   }

//   // Make sure pending changes are committed
//   await annotationApi.commit();

//   // Export all annotations
//   const annotations = await annotationApi.exportAnnotations();

//   console.log("========== EXPORTED ANNOTATIONS ==========");
//   console.log(annotations);
//   console.log("==========================================");

//   return annotations;
// }


// export async function exportAnnotations(annotationApi) {

//     await annotationApi.commit();

//     // const task = annotationApi.exportAnnotations();

//     // console.log("TASK");
//     // console.log(task);

//     // console.log("STATE");
//     // console.log(task.state);

//     // console.log("PROMISE");
//     // console.log(task._promise);

//     const task = annotationApi.exportAnnotations();

//     console.log("TASK");
//     console.dir(task);

//     console.log("Prototype");
//     console.dir(Object.getPrototypeOf(task));

//     console.log("Own Keys");
//     console.log(Object.keys(task));

//     console.log("Prototype Methods");
//     console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(task)));

//     return task;
// }


export async function exportAnnotations(annotationApi) {
  if (!annotationApi) {
    throw new Error("Annotation API not available");
  }

  await annotationApi.commit();

  const task = annotationApi.exportAnnotations();

  const annotations = await task.toPromise();

  console.log("===== EXPORTED ANNOTATIONS =====");
  console.log(annotations);
  console.log("===============================");

  return annotations;
}