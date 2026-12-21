import{j as e,r as y}from"./iframe-BljgErXe.js";import{A as t,b as n,a as s,I as B}from"./alert-BInJgE2E.js";import{C as A}from"./circle-alert-BDaTMzyF.js";import{T as C}from"./triangle-alert-Cu-Qvkfu.js";import{I as b}from"./info-BkWyaDOZ.js";import{C as S}from"./circle-check-DvzSUkGk.js";import{T as k}from"./text-D-tTiW0j.js";import{B as f}from"./button-CABhkxux.js";import"./preload-helper-PPVm8Dsz.js";import"./x-BKkbvxHR.js";import"./createLucideIcon-_Y3dXDYw.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-CuZQcs2C.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-ChHIYx_k.js";import"./ReactStore-CjnB_4Kj.js";import"./index-B__5Tu47.js";import"./index-DY_SXQ3i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dh5QZP53.js";import"./useIsoLayoutEffect-SDfA5RFh.js";import"./useRenderElement-Dn5xL1n0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CzL6mb_P.js";import"./with-selector-CAEKayiU.js";import"./FloatingRootStore-id1jxdQa.js";import"./useOpenChangeComplete-Colmwv6X.js";import"./useAnimationFrame-CfElf1XU.js";import"./useOnMount-MLAoHHzd.js";import"./useTimeout-cNe1pqXy.js";import"./useTransitionStatus-cf5iI7CY.js";import"./store-7SyPH1je.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CsMSaZDi.js";import"./useBaseUiId-oDVhQ6R-.js";import"./safePolygon-BnzZEm0S.js";import"./useFocus-D-b6YweI.js";import"./usePopupHandleStore-nufftRks.js";import"./FloatingPortalLite-CGdpBU5y.js";import"./usePositioner-Cjqalc8X.js";import"./DirectionContext-CN6Vp0XL.js";import"./useRender-Bo6MnhBr.js";import"./indicator-DH4EDUlB.js";import"./Button-B3TKnsrV.js";import"./useButton-cA-lhAxu.js";import"./loader-circle-DsTbQeFv.js";const{expect:x,fn:v,userEvent:V,within:j}=__STORYBOOK_MODULE_TEST__,ke={title:"Design System Package/Alert",component:t,parameters:{controls:{include:["variant"]},docs:{description:{component:"The icon, title and description share the status color. Use success after a confirmed save, info for updates, warning for risks and destructive for failures. A short message can use the description alone. Include the outcome in words."}}},args:{variant:"default"},argTypes:{variant:{control:"select",options:["default","destructive","warning","info","success"]}},render:r=>e.jsxs(t,{...r,children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(n,{children:"Prices changed since your last save"}),e.jsx(s,{children:e.jsx("p",{children:"Review the ingredient costs before you export the recipe."})})]})},l={},d={render:r=>e.jsxs(t,{...r,children:[e.jsx(n,{children:"Draft saved"}),e.jsx(s,{children:"Only you can see it until you share it."})]})},p={render:()=>e.jsxs(e.Fragment,{children:[e.jsxs(t,{variant:"destructive",children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(s,{children:"Another edit changed this recipe. Reload it before saving."})]}),e.jsxs(t,{variant:"warning",children:[e.jsx(C,{"aria-hidden":"true"}),e.jsx(n,{children:"Some ingredients are missing a price"}),e.jsx(s,{children:"Check the ingredient costs before exporting."})]}),e.jsxs(t,{variant:"info",children:[e.jsx(b,{"aria-hidden":"true"}),e.jsx(n,{children:"This recipe is shared with your team"})]}),e.jsxs(t,{variant:"success",children:[e.jsx(S,{"aria-hidden":"true"}),e.jsx(s,{children:"Target spec saved."})]})]}),play:async({canvasElement:r})=>{const i=j(r);await x(i.getByText("Target spec saved.").closest('[role="status"]')).toBeVisible(),await x(i.getByText(/Another edit/).closest('[role="alert"]')).toBeVisible()}},T="Some values need a second look, but they will not stop you from continuing.",a={args:{variant:"warning"},argTypes:{variant:{options:["warning","destructive"]}},render:function(i){const[o,c]=y.useState(1),w=i.variant==="destructive";return e.jsxs(t,{...i,action:e.jsxs(e.Fragment,{children:[e.jsxs(k,{variant:"subtitle",tone:"muted",children:[o," of 3"]}),e.jsx(f,{emphasis:"tertiary",onClick:()=>c(D=>D%3+1),children:"View issue"})]}),children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(s,{children:w?"There are conflicting values in the form. Fix them before continuing.":T})]})},play:async({canvasElement:r})=>{const i=j(r);i.getByRole("button",{name:"View issue"}).focus(),await V.keyboard("{Enter}"),await x(i.getByText("2 of 3")).toBeVisible()}},m={...a,decorators:[r=>e.jsx("div",{className:"pf-alert-story-narrow",children:e.jsx(r,{})})]},u={args:{variant:"warning"},render:r=>e.jsxs(t,{...r,action:e.jsx(f,{size:"small",emphasis:"tertiary",onClick:v(),children:"Review ingredient details"}),dismiss:{label:"Dismiss review notice",onDismiss:v()},children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(n,{children:"Review needed"}),e.jsx(s,{children:T})]})},h={args:{variant:"info"},render:function(i){const[o,c]=y.useState(!0);return o?e.jsxs(t,{...i,dismiss:{label:"Dismiss recipe notice",onDismiss:()=>c(!1)},children:[e.jsx(b,{"aria-hidden":"true"}),e.jsx(n,{children:"The recipe is ready to review"}),e.jsx(s,{children:"You can find it in your project."})]}):e.jsx(f,{emphasis:"secondary",onClick:()=>c(!0),children:"Show notice again"})}},g={render:()=>e.jsx(B,{message:"The AI provider could not be reached. Please try again later.",retry:{label:"Retry",onClick:v()},dismiss:{label:"Close",onClick:v()}})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <Alert {...args}>
      <AlertTitle>Draft saved</AlertTitle>
      <AlertDescription>
        Only you can see it until you share it.
      </AlertDescription>
    </Alert>
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <Alert variant="destructive">
        <CircleAlert aria-hidden="true" />
        <AlertDescription>
          Another edit changed this recipe. Reload it before saving.
        </AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlert aria-hidden="true" />
        <AlertTitle>Some ingredients are missing a price</AlertTitle>
        <AlertDescription>
          Check the ingredient costs before exporting.
        </AlertDescription>
      </Alert>
      <Alert variant="info">
        <Info aria-hidden="true" />
        <AlertTitle>This recipe is shared with your team</AlertTitle>
      </Alert>
      <Alert variant="success">
        <CircleCheck aria-hidden="true" />
        <AlertDescription>Target spec saved.</AlertDescription>
      </Alert>
    </>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Target spec saved.").closest('[role="status"]')).toBeVisible();
    await expect(canvas.getByText(/Another edit/).closest('[role="alert"]')).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "warning"
  },
  argTypes: {
    variant: {
      options: ["warning", "destructive"]
    }
  },
  render: function ValidationActionExample(args) {
    const [position, setPosition] = useState(1);
    const blocking = args.variant === "destructive";
    return <Alert {...args} action={<>
            <Text variant="subtitle" tone="muted">
              {position} of 3
            </Text>
            <Button emphasis="tertiary" onClick={() => setPosition(previous => previous % 3 + 1)}>
              View issue
            </Button>
          </>}>
        <CircleAlert aria-hidden="true" />
        <AlertDescription>
          {blocking ? "There are conflicting values in the form. Fix them before continuing." : validationMessage}
        </AlertDescription>
      </Alert>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const action = canvas.getByRole("button", {
      name: "View issue"
    });
    action.focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByText("2 of 3")).toBeVisible();
  }
}`,...a.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...ValidationAction,
  decorators: [Story => <div className="pf-alert-story-narrow">
        <Story />
      </div>]
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "warning"
  },
  render: args => <Alert {...args} action={<Button size="small" emphasis="tertiary" onClick={fn()}>
          Review ingredient details
        </Button>} dismiss={{
    label: "Dismiss review notice",
    onDismiss: fn()
  }}>
      <CircleAlert aria-hidden="true" />
      <AlertTitle>Review needed</AlertTitle>
      <AlertDescription>{validationMessage}</AlertDescription>
    </Alert>
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "info"
  },
  render: function DismissibleBanner(args) {
    const [visible, setVisible] = useState(true);
    return visible ? <Alert {...args} dismiss={{
      label: "Dismiss recipe notice",
      onDismiss: () => setVisible(false)
    }}>
        <Info aria-hidden="true" />
        <AlertTitle>The recipe is ready to review</AlertTitle>
        <AlertDescription>You can find it in your project.</AlertDescription>
      </Alert> : <Button emphasis="secondary" onClick={() => setVisible(true)}>
        Show notice again
      </Button>;
  }
}`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <InlineErrorNotice message="The AI provider could not be reached. Please try again later." retry={{
    label: "Retry",
    onClick: fn()
  }} dismiss={{
    label: "Close",
    onClick: fn()
  }} />
}`,...g.parameters?.docs?.source}}};const Ve=["Playground","TextOnly","StatusBanners","ValidationAction","ValidationActionNarrow","ActionAndDismiss","Dismissible","FailedRequest"];export{u as ActionAndDismiss,h as Dismissible,g as FailedRequest,l as Playground,p as StatusBanners,d as TextOnly,a as ValidationAction,m as ValidationActionNarrow,Ve as __namedExportsOrder,ke as default};
