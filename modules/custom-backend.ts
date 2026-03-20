import {ZuploContext, ZuploRequest} from "@zuplo/runtime";

type MyPolicyOptionsType = {
  myOption: any;
};

export default async function policy(
  request: ZuploRequest,
  context: ZuploContext,
  options: MyPolicyOptionsType,
  policyName: string
) {
  
  const qs = request.query.foo;

  context.log.info({ qs });

  context.custom.backendUrl = "https://jsonplaceholder.typicode.com/todos";

  if (qs === "bar") {
    context.custom.backendUrl = "https://echo.zuplo.io";
  }

  if (qs === undefined || qs === "") {
    context.custom.backendUrl = "https://google.com"
  }

  return request;
}
