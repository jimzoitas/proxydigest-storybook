import{j as e,r as D}from"./iframe-B4BdfQBA.js";import{B as u}from"./button-BVCrQMNx.js";import{I as j}from"./proxyLogo-CzHoIAWe.js";import{u as x}from"./useTranslation-CmnMyrv7.js";import{D as k,b as R,c as S,d as B,e as E,f as I}from"./dialog-CgnjchvA.js";import{R as b}from"./retry-dialog-Bro6rJ86.js";import{u as L,cQ as N}from"./store-BCNjBhs6.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C11MaB_Z.js";import"./useRender-DsPS58qr.js";import"./useRenderElement-CVxfnyqj.js";import"./Indicator-BanDuxWY.js";import"./cn-a2cGjBH1.js";import"./Button-DQvJx8No.js";import"./useButton-ESafTFuD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BJpzyjzQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C1yNqlV4.js";import"./createLucideIcon-CzMKIvx-.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CeXDzjZ6.js";import"./overlay-events-Dnx9G4pZ.js";import"./as-child-button-BYmGUtW1.js";import"./AlertDialogTrigger-Dz2Vt497.js";import"./DialogTrigger-CYgT4yQ7.js";import"./useOpenInteractionType-DKKuKR8H.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-C6gdyq4Y.js";import"./useOnMount-CW3Z-NzT.js";import"./useAnimationFrame-B676us_p.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DptVFu7N.js";import"./index-BQgveM4f.js";import"./index-50NGX1u8.js";import"./reason-parts-B6X2HZDO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cbp8w16m.js";import"./with-selector-DwY8Qywx.js";import"./useValueAsRef-ClK0uMSB.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D5beu6rf.js";import"./useOpenChangeComplete-CI5Ki2y6.js";import"./useTransitionStatus-Cr1CCw_v.js";import"./useValueChanged-DPB-_xZE.js";import"./store-DZUCtK3p.js";import"./useBaseUiId-BAnFmaxP.js";import"./composite-DrRmP47D.js";import"./inertValue-DNRjN2_8.js";import"./usePopupHandleStore-msGkTmz3.js";import"./DialogRoot-DItoA7Sy.js";import"./x-DMb8dTV9.js";import"./dialog-core-Bj_2z8gz.js";/* empty css                            */import"./index-BQtWxsvZ.js";import"./helpers-BUPkAPg2.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CCH1aNFi.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DJ0-Ez_R.js";import"./scale-BSRbbMTf.js";import"./flask-conical-BGiauGy7.js";import"./square-pen-CtqggvWG.js";import"./index-Ce-MCadu.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";function f(){const{t:o}=x("common");return e.jsxs("div",{className:"pf-loading-screen",children:[e.jsxs("div",{className:"pf-loading-screen__art",children:[e.jsxs("div",{className:"pf-loading-screen__frame",children:[e.jsx("img",{src:j,alt:"",className:"pf-loading-screen__logo"}),e.jsx("div",{className:"pf-loading-screen__shimmer",style:{background:"var(--group-feedback-color-fill-motion-shimmer-gradient)",animation:"pf-loading-shimmer var(--group-feedback-motion-loading-shimmer-duration) var(--group-feedback-motion-loading-shimmer-easing) infinite"}})]}),e.jsx("div",{className:"pf-loading-screen__glow"})]}),e.jsxs("div",{className:"pf-loading-screen__copy",children:[e.jsx("p",{className:"pf-loading-screen__message",children:o("loading.preparingWorkspace")}),e.jsx("p",{className:"pf-loading-screen__submessage",children:o("loading.gettingStarted")})]}),e.jsxs("div",{className:"pf-loading-screen__dots",children:[e.jsx("span",{className:"pf-loading-screen__dot pf-loading-screen__dot--aqua",style:{animationDelay:"var(--group-feedback-motion-stagger-instant)",animationDuration:"var(--group-feedback-motion-bounce-duration)"}}),e.jsx("span",{className:"pf-loading-screen__dot pf-loading-screen__dot--small pf-loading-screen__dot--mint",style:{animationDelay:"var(--group-feedback-motion-stagger-short)",animationDuration:"var(--group-feedback-motion-bounce-duration)"}}),e.jsx("span",{className:"pf-loading-screen__dot pf-loading-screen__dot--sky",style:{animationDelay:"var(--group-feedback-motion-stagger-long)",animationDuration:"var(--group-feedback-motion-bounce-duration)"}})]})]})}f.__docgenInfo={description:`Full-screen loading screen shown during app initialization
(login, permissions loading, refresh)`,methods:[],displayName:"AppLoadingScreen"};function v({open:o,onStayLoggedIn:t,onLogout:a}){const{t:i}=x("auth");return e.jsx(k,{open:o,modal:!0,children:e.jsxs(R,{className:"pf-inactivity-dialog-dialog",onInteractOutside:n=>n.preventDefault(),onEscapeKeyDown:n=>n.preventDefault(),children:[e.jsxs(S,{children:[e.jsx(B,{children:i("inactivityDialog.title")}),e.jsx(E,{children:i("inactivityDialog.message")})]}),e.jsxs(I,{className:"pf-inactivity-dialog-actions",children:[e.jsx(u,{onClick:t,className:"pf-inactivity-dialog-action",children:i("inactivityDialog.keepLoggedIn")}),e.jsx(u,{onClick:a,variant:"outline",className:"pf-inactivity-dialog-action",children:i("inactivityDialog.logOutNow")})]})]})})}v.__docgenInfo={description:"",methods:[],displayName:"InactivityDialog",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onStayLoggedIn:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onLogout:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};const{expect:y,fn:h,userEvent:r,within:s}=__STORYBOOK_MODULE_TEST__;function w({surface:o,onStayLoggedIn:t,onLogout:a}){const[i,n]=D.useState(!1),_=L();return o==="loading"?e.jsx(f,{}):o==="retry"?e.jsxs(e.Fragment,{children:[e.jsx(u,{onClick:()=>_(N({title:"Retry local operation",message:"This example reports a local failure; no request is running."})),children:"Open retry"}),e.jsx(b,{})]}):e.jsxs(e.Fragment,{children:[e.jsx(u,{onClick:()=>n(!0),children:"Open inactivity warning"}),e.jsx(v,{open:i,onStayLoggedIn:()=>{t(),n(!1)},onLogout:()=>{a(),n(!1)}})]})}const Ze={title:"Patterns/Session Feedback",component:w,subcomponents:{AppLoadingScreen:f,InactivityDialog:v,RetryDialog:b},tags:["autodocs"],args:{surface:"inactivity",onStayLoggedIn:h(),onLogout:h()},argTypes:{surface:{control:"inline-radio",options:["inactivity","retry","loading"]},onStayLoggedIn:{control:!1},onLogout:{control:!1}},parameters:{docs:{description:{component:"Actual session surfaces preserve their distinct host contracts. InactivityDialog is a controlled two-choice modal: open, onStayLoggedIn and onLogout. Its intentional forced choice prevents Escape and outside dismissal; the owning session hook performs renewal/logout and controls closing. The fixture closes locally only after recording a choice. RetryDialog reads global retry state and dispatches confirmRetry/cancelRetry for the owning saga; this example mounts the real reducer and does not simulate a successful retry or automatically consume those saga signals. AppLoadingScreen is the real full-viewport branded initialization state. None of these examples changes authentication or contacts a tenant."}}},render:o=>e.jsx(w,{...o},o.surface)},c={},l={play:async({canvasElement:o,args:t})=>{await r.click(s(o).getByRole("button",{name:"Open inactivity warning"}));const a=s(o.ownerDocument.body);await r.keyboard("{Escape}"),await y(a.getByRole("dialog")).toBeVisible(),await r.click(a.getByRole("button",{name:"Keep me logged in"})),await y(t.onStayLoggedIn).toHaveBeenCalledTimes(1)}},p={play:async({canvasElement:o,args:t})=>{await r.click(s(o).getByRole("button",{name:"Open inactivity warning"}));const a=s(o.ownerDocument.body);await r.click(a.getByRole("button",{name:"Log out now"})),await y(t.onLogout).toHaveBeenCalledTimes(1)}},m={args:{surface:"retry"},play:async({canvasElement:o})=>{await r.click(s(o).getByRole("button",{name:"Open retry"})),await y(s(o.ownerDocument.body).getByRole("dialog")).toHaveAccessibleName("Retry local operation")}},d={args:{surface:"loading"}},g={parameters:{docs:{description:{story:"Inactivity: title, explanation, explicit renewal and logout choices. Retry: global dialog presentation plus saga-owned response actions. Initialization: full-screen branded animation and preparation copy."}}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Open inactivity warning"
    }));
    const c = within(canvasElement.ownerDocument.body);
    await userEvent.keyboard("{Escape}");
    await expect(c.getByRole("dialog")).toBeVisible();
    await userEvent.click(c.getByRole("button", {
      name: "Keep me logged in"
    }));
    await expect(args.onStayLoggedIn).toHaveBeenCalledTimes(1);
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Open inactivity warning"
    }));
    const c = within(canvasElement.ownerDocument.body);
    await userEvent.click(c.getByRole("button", {
      name: "Log out now"
    }));
    await expect(args.onLogout).toHaveBeenCalledTimes(1);
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "retry"
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Open retry"
    }));
    await expect(within(canvasElement.ownerDocument.body).getByRole("dialog")).toHaveAccessibleName("Retry local operation");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "loading"
  }
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Inactivity: title, explanation, explicit renewal and logout choices. Retry: global dialog presentation plus saga-owned response actions. Initialization: full-screen branded animation and preparation copy."
      }
    }
  }
}`,...g.parameters?.docs?.source}}};const $e=["Playground","KeepSession","LogoutChoice","Retry","Initialization","Anatomy"];export{g as Anatomy,d as Initialization,l as KeepSession,p as LogoutChoice,c as Playground,m as Retry,$e as __namedExportsOrder,Ze as default};
