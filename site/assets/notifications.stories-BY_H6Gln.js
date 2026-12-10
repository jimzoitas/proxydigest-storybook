import{r as q,j as t}from"./iframe-DWzZ4I_g.js";import{T as M,t as E}from"./index-CnAa0yex.js";import{B as d}from"./button-oGRWJloy.js";import{T as _,a as D,b as L,c as O,d as P,e as V,f as H,g as F,t as Y}from"./toaster-D2FOYZsm.js";import{T as $}from"./sonner-C9ZndCG3.js";import{g as z,b as G}from"./numeric-defaults-CEb0hA8-.js";import{c as J}from"./cn-a2cGjBH1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8l6i4nw.js";import"./index-BbXN1S5i.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-W4QxEDXz.js";import"./useRender-pG1sNiad.js";import"./useRenderElement-CHssZ2En.js";import"./Indicator-CAMlZO-G.js";import"./Button-6AegdEvg.js";import"./useButton-C6I8kZEB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CoQc9rfd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CYt_H1YW.js";import"./createLucideIcon-p_oPl-K8.js";import"./overlay-events-J04xcsQD.js";import"./as-child-button-Blq2IMKj.js";import"./x-BSjCk01B.js";function Q(e){const a=new MutationObserver(e);return a.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),()=>a.disconnect()}const X=()=>document.documentElement.classList.contains("dark")?"dark":"light",Z=()=>"light";function C({className:e,style:a,theme:c,duration:n=G["--group-feedback-toast-dismiss-delay"],gap:s=z["--group-feedback-toast-gap"],offset:p="var(--group-feedback-toast-viewport-offset)",mobileOffset:U="var(--group-feedback-toast-mobile-offset)",...W}){const K=q.useSyncExternalStore(Q,X,Z);return t.jsx(M,{...W,theme:c??K,className:J("pf-application-toaster",e),duration:n,gap:s,offset:p,mobileOffset:U,style:{"--width":"var(--group-feedback-toast-width)",...a}})}C.__docgenInfo={description:"Sonner delivery with the active app scheme or an explicit host override.",methods:[],displayName:"ApplicationToaster",props:{duration:{defaultValue:{value:'groupDurationDefaults["--group-feedback-toast-dismiss-delay"]',computed:!0},required:!1},gap:{defaultValue:{value:'groupLengthDefaults["--group-feedback-toast-gap"]',computed:!0},required:!1},offset:{defaultValue:{value:'"var(--group-feedback-toast-viewport-offset)"',computed:!1},required:!1},mobileOffset:{defaultValue:{value:'"var(--group-feedback-toast-mobile-offset)"',computed:!1},required:!1}}};const{expect:o,fn:ee,userEvent:i,waitFor:N,within:r}=__STORYBOOK_MODULE_TEST__;function I({variant:e,action:a,description:c,onAction:n}){const[s,p]=q.useState(!1);return t.jsxs(O,{duration:1/0,children:[t.jsx(d,{onClick:()=>p(!0),children:"Show notification"}),t.jsx("output",{"aria-label":"Notification open",children:String(s)}),t.jsxs(F,{open:s,onOpenChange:p,variant:e,children:[t.jsxs("div",{children:[t.jsx(L,{children:"Local example notification"}),t.jsx(P,{children:c})]}),a&&t.jsx(H,{altText:"Review the local example",onClick:n,children:"Review"}),t.jsx(V,{})]}),t.jsx(D,{})]})}const je={title:"Components/Feedback/Notifications",component:I,subcomponents:{Toast:F,ToastAction:H,ToastClose:V,ToastDescription:P,ToastProvider:O,ToastTitle:L,ToastViewport:D,Toaster:_,SonnerToaster:$,ApplicationToaster:C},tags:["autodocs"],args:{variant:"default",action:!0,description:"This fixture has not saved or sent anything.",onAction:ee()},argTypes:{variant:{control:"inline-radio",options:["default","success","destructive"]},onAction:{control:!1}},parameters:{docs:{description:{component:"The native notification composition with Base UI action controls, legacy hook Toaster, and Sonner adapter remain separate supported delivery APIs. Use a brief title, optional explanation and an action with useful altText; do not put a required decision in an expiring notification. Toast open/onOpenChange can be controlled, duration controls dismissal, swipeDirection/viewport hotkey follow the provider contract. A close control is named and focus visible. The hook Toaster consumes useToast's existing store; Sonner uses its own event store and optional toasterId. The production ApplicationToaster follows the active app theme and preserves Sonner richColors and delivery props; its frame uses Feedback group tokens such as --group-feedback-toast-gap, and its palette uses roles such as --group-feedback-color-fill-toast-light-success-bg. The app adapter and the Base UI package both default to five seconds via --group-feedback-toast-dismiss-delay. Individual calls can set their own duration. The Base UI package uses the same Feedback palette. The Sonner adapter also accepts an explicit theme override. The separate themed Sonner adapter retains its own supported styling. These adapters cannot share state without changing consumer contracts. Product success messages must follow an actual successful operation. All examples here explicitly report local fixtures only. Controls and action callbacks are live; permanent duration is fixture-only for inspection."}}},render:e=>t.jsx(I,{...e})},l=async e=>(await i.click(r(e).getByRole("button",{name:"Show notification"})),r(e.ownerDocument.body)),m={},u={play:async({canvasElement:e})=>{const a=await l(e);await o(a.getByText("Local example notification")).toBeVisible()}},f={args:{variant:"success"},play:async({canvasElement:e})=>{await l(e)}},y={args:{variant:"destructive"},play:async({canvasElement:e})=>{await l(e)}},h={args:{action:!1},play:async({canvasElement:e})=>{const a=await l(e);await o(a.queryByRole("button",{name:"Review"})).not.toBeInTheDocument()}},v={play:async({canvasElement:e,args:a})=>{(await l(e)).getByRole("button",{name:"Review"}).focus(),await i.keyboard("{Enter}"),await o(a.onAction).toHaveBeenCalledTimes(1)}},w={play:async({canvasElement:e})=>{const a=await l(e);await i.click(a.getByRole("button",{name:"Close"})),await o(r(e).getByLabelText("Notification open")).toHaveTextContent("false")}},x={render:()=>t.jsxs(t.Fragment,{children:[t.jsx(d,{onClick:()=>Y({title:"Hook adapter example",description:"Local notification only."}),children:"Show hook notification"}),t.jsx(_,{})]}),play:async({canvasElement:e})=>{await i.click(r(e).getByRole("button",{name:"Show hook notification"}));const a=r(e.ownerDocument.body);await o(await a.findByText("Hook adapter example")).toBeVisible(),await i.click(a.getByRole("button",{name:"Close"}))}},g={render:()=>t.jsxs(t.Fragment,{children:[t.jsx(d,{onClick:()=>E("Sonner adapter example",{id:"family-notifications-example",toasterId:"family-notifications",description:"Local notification only.",duration:1/0}),children:"Show Sonner notification"}),t.jsx($,{id:"family-notifications",closeButton:!0})]}),play:async({canvasElement:e})=>{await i.click(r(e).getByRole("button",{name:"Show Sonner notification"})),await o(await r(e).findByText("Sonner adapter example")).toBeVisible(),E.dismiss("family-notifications-example"),await N(()=>o(r(e).queryByText("Sonner adapter example")).not.toBeInTheDocument())}},T={render:e=>t.jsxs(t.Fragment,{children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Provider owns timing, viewport and announcement behavior."}),t.jsx("li",{children:"Title and optional description convey a local event."}),t.jsx("li",{children:"Optional action names its purpose; independent close dismisses."})]}),t.jsx(I,{...e})]})},b={parameters:{docs:{description:{story:"The original toast primitives start open for anatomy inspection, with permanent fixture-only duration. The close action remains keyboard accessible and appears on hover/focus as in the product."}}},render:e=>t.jsxs(O,{duration:1/0,children:[t.jsxs(F,{defaultOpen:!0,variant:e.variant,"data-anatomy-notification":!0,children:[t.jsxs("div",{children:[t.jsx(L,{"data-anatomy-part":"title",children:"Local example notification"}),t.jsx(P,{"data-anatomy-part":"description",children:e.description})]}),e.action&&t.jsx(H,{altText:"Review the local example",onClick:e.onAction,children:"Review"}),t.jsx(V,{})]}),t.jsx(D,{})]})},R=e=>({parameters:{layout:"fullscreen",docs:{description:{story:"The actual production Sonner adapter. Error messages use a neutral floating surface and a red status icon. The dismiss control sits inside the trailing edge. Action text uses the inverse neutral pair. No backend operation is represented."}}},render:a=>t.jsxs(t.Fragment,{children:[t.jsxs(d,{onClick:()=>E[e](`Application ${e} example`,{id:`application-${e}`,toasterId:`application-family-${e}`,description:a.description,duration:1/0,action:a.action?{label:"Review example",onClick:a.onAction}:void 0}),children:["Show application ",e]}),t.jsx(C,{id:`application-family-${e}`,richColors:!0,closeButton:!0})]}),play:async({canvasElement:a,args:c})=>{const n=r(a);await i.click(n.getByRole("button",{name:`Show application ${e}`}));const s=await n.findByText(`Application ${e} example`);await o(s.closest("[data-sonner-toast]")).toHaveAttribute("data-type",e),await o(s.closest("[data-sonner-toaster]")).toHaveAttribute("data-sonner-theme",a.ownerDocument.documentElement.classList.contains("dark")?"dark":"light"),c.action&&await o(n.getByRole("button",{name:"Review example"})).toBeVisible(),n.getByRole("button",{name:"Close toast"}).focus(),await i.keyboard("{Enter}"),await N(()=>o(n.queryByText(`Application ${e} example`)).not.toBeInTheDocument())}}),S=R("success"),B=R("info"),k=R("warning"),A=R("error"),j={render:()=>t.jsxs(t.Fragment,{children:[t.jsx(d,{onClick:()=>E.error("The AI provider could not be reached. Please try again later.",{id:"provider-error-example",toasterId:"provider-error-example",duration:1/0}),children:"Show provider error"}),t.jsx(C,{id:"provider-error-example",richColors:!0,closeButton:!0})]})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = await show(canvasElement);
    await expect(c.getByText("Local example notification")).toBeVisible();
  }
}`,...u.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "success"
  },
  play: async ({
    canvasElement
  }) => {
    await show(canvasElement);
  }
}`,...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "destructive"
  },
  play: async ({
    canvasElement
  }) => {
    await show(canvasElement);
  }
}`,...y.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    action: false
  },
  play: async ({
    canvasElement
  }) => {
    const c = await show(canvasElement);
    await expect(c.queryByRole("button", {
      name: "Review"
    })).not.toBeInTheDocument();
  }
}`,...h.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = await show(canvasElement);
    c.getByRole("button", {
      name: "Review"
    }).focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  }
}`,...v.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = await show(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Close"
    }));
    await expect(within(canvasElement).getByLabelText("Notification open")).toHaveTextContent("false");
  }
}`,...w.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <Button onClick={() => legacyToast({
      title: "Hook adapter example",
      description: "Local notification only."
    })}>
        Show hook notification
      </Button>
      <Toaster />
    </>,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Show hook notification"
    }));
    const c = within(canvasElement.ownerDocument.body);
    await expect(await c.findByText("Hook adapter example")).toBeVisible();
    await userEvent.click(c.getByRole("button", {
      name: "Close"
    }));
  }
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <Button onClick={() => notify("Sonner adapter example", {
      id: "family-notifications-example",
      toasterId: "family-notifications",
      description: "Local notification only.",
      duration: Infinity
    })}>
        Show Sonner notification
      </Button>
      <SonnerToaster id="family-notifications" closeButton />
    </>,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Show Sonner notification"
    }));
    await expect(await within(canvasElement).findByText("Sonner adapter example")).toBeVisible();
    notify.dismiss("family-notifications-example");
    await waitFor(() => expect(within(canvasElement).queryByText("Sonner adapter example")).not.toBeInTheDocument());
  }
}`,...g.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <>
      <ol>
        <li>Provider owns timing, viewport and announcement behavior.</li>
        <li>Title and optional description convey a local event.</li>
        <li>Optional action names its purpose; independent close dismisses.</li>
      </ol>
      <NotificationExample {...args} />
    </>
}`,...T.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "The original toast primitives start open for anatomy inspection, with permanent fixture-only duration. The close action remains keyboard accessible and appears on hover/focus as in the product."
      }
    }
  },
  render: args => <ToastProvider duration={Infinity}>
      <Toast defaultOpen variant={args.variant} data-anatomy-notification>
        <div>
          <ToastTitle data-anatomy-part="title">
            Local example notification
          </ToastTitle>
          <ToastDescription data-anatomy-part="description">
            {args.description}
          </ToastDescription>
        </div>
        {args.action && <ToastAction altText="Review the local example" onClick={args.onAction}>
            Review
          </ToastAction>}
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
}`,...b.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:'applicationStory("success")',...S.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:'applicationStory("info")',...B.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:'applicationStory("warning")',...k.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:'applicationStory("error")',...A.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <Button onClick={() => notify.error("The AI provider could not be reached. Please try again later.", {
      id: "provider-error-example",
      toasterId: "provider-error-example",
      duration: Infinity
    })}>
        Show provider error
      </Button>
      <ApplicationToaster id="provider-error-example" richColors closeButton />
    </>
}`,...j.parameters?.docs?.source}}};const Ee=["Playground","Default","Success","Destructive","WithoutAction","KeyboardAction","Dismiss","HookAdapter","SonnerAdapter","Anatomy","AnnotatedAnatomy","ApplicationSuccess","ApplicationInfo","ApplicationWarning","ApplicationError","ApplicationProviderError"];export{T as Anatomy,b as AnnotatedAnatomy,A as ApplicationError,B as ApplicationInfo,j as ApplicationProviderError,S as ApplicationSuccess,k as ApplicationWarning,u as Default,y as Destructive,w as Dismiss,x as HookAdapter,v as KeyboardAction,m as Playground,g as SonnerAdapter,f as Success,h as WithoutAction,Ee as __namedExportsOrder,je as default};
