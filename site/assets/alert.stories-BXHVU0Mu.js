import{j as e,r as y}from"./iframe-BoFvwZ_z.js";import{A as t,b as n,a as s,I as B}from"./alert-wurqSUlu.js";import{C as A}from"./circle-alert-QhWkd4Qq.js";import{T as C}from"./triangle-alert-5APqhFd8.js";import{I as b}from"./info-B9bElu1Q.js";import{C as S}from"./circle-check-BtsJCxZP.js";import{T as k}from"./text-BLCLC883.js";import{B as f}from"./button-CGPoJrmL.js";import"./preload-helper-PPVm8Dsz.js";import"./x-uTz959Xy.js";import"./createLucideIcon-w4K3RC7v.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-CLPXte0x.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-27rC1S3r.js";import"./ReactStore-DKArfAZy.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BrnBRUwd.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./useRenderElement-BlTF8QMs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgJka2z7.js";import"./with-selector-DjCCC1Jc.js";import"./FloatingRootStore-BGnDm86T.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./useAnimationFrame-S666-2mt.js";import"./useOnMount-Yhc9111a.js";import"./useTimeout-CgmL7EOZ.js";import"./useTransitionStatus-p027k2SE.js";import"./store-BSZ0lvNb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CX3BV7-N.js";import"./useBaseUiId-Ban0aTrJ.js";import"./safePolygon-CGEchP5e.js";import"./useFocus-B28qOwEh.js";import"./usePopupHandleStore-DGOw_r75.js";import"./FloatingPortalLite-DyhN4Td3.js";import"./usePositioner-Cd59otKf.js";import"./DirectionContext-BF8gwR1H.js";import"./useRender-DTv5buBI.js";import"./loader-circle-u0UeDO1d.js";import"./sparkle-DrKzqWE4.js";import"./plus-C2mY5nsH.js";import"./sparkles-0QZTPcLa.js";import"./indicator-CX1O0tZB.js";import"./Button-BLatih9R.js";import"./useButton-BIpOFsOv.js";const{expect:x,fn:v,userEvent:V,within:j}=__STORYBOOK_MODULE_TEST__,Re={title:"Design System Package/Alert",component:t,parameters:{controls:{include:["variant"]},docs:{description:{component:"The icon, title and description share the status color. Use success after a confirmed save, info for updates, warning for risks and destructive for failures. A short message can use the description alone. Include the outcome in words."}}},args:{variant:"default"},argTypes:{variant:{control:"select",options:["default","destructive","warning","info","success"]}},render:r=>e.jsxs(t,{...r,children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(n,{children:"Prices changed since your last save"}),e.jsx(s,{children:e.jsx("p",{children:"Review the ingredient costs before you export the recipe."})})]})},l={},d={render:r=>e.jsxs(t,{...r,children:[e.jsx(n,{children:"Draft saved"}),e.jsx(s,{children:"Only you can see it until you share it."})]})},p={render:()=>e.jsxs(e.Fragment,{children:[e.jsxs(t,{variant:"destructive",children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(s,{children:"Another edit changed this recipe. Reload it before saving."})]}),e.jsxs(t,{variant:"warning",children:[e.jsx(C,{"aria-hidden":"true"}),e.jsx(n,{children:"Some ingredients are missing a price"}),e.jsx(s,{children:"Check the ingredient costs before exporting."})]}),e.jsxs(t,{variant:"info",children:[e.jsx(b,{"aria-hidden":"true"}),e.jsx(n,{children:"This recipe is shared with your team"})]}),e.jsxs(t,{variant:"success",children:[e.jsx(S,{"aria-hidden":"true"}),e.jsx(s,{children:"Target spec saved."})]})]}),play:async({canvasElement:r})=>{const i=j(r);await x(i.getByText("Target spec saved.").closest('[role="status"]')).toBeVisible(),await x(i.getByText(/Another edit/).closest('[role="alert"]')).toBeVisible()}},T="Some values need a second look, but they will not stop you from continuing.",a={args:{variant:"warning"},argTypes:{variant:{options:["warning","destructive"]}},render:function(i){const[o,c]=y.useState(1),w=i.variant==="destructive";return e.jsxs(t,{...i,action:e.jsxs(e.Fragment,{children:[e.jsxs(k,{variant:"subtitle",tone:"muted",children:[o," of 3"]}),e.jsx(f,{emphasis:"tertiary",onClick:()=>c(D=>D%3+1),children:"View issue"})]}),children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(s,{children:w?"There are conflicting values in the form. Fix them before continuing.":T})]})},play:async({canvasElement:r})=>{const i=j(r);i.getByRole("button",{name:"View issue"}).focus(),await V.keyboard("{Enter}"),await x(i.getByText("2 of 3")).toBeVisible()}},m={...a,decorators:[r=>e.jsx("div",{className:"pf-alert-story-narrow",children:e.jsx(r,{})})]},u={args:{variant:"warning"},render:r=>e.jsxs(t,{...r,action:e.jsx(f,{size:"small",emphasis:"tertiary",onClick:v(),children:"Review ingredient details"}),dismiss:{label:"Dismiss review notice",onDismiss:v()},children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(n,{children:"Review needed"}),e.jsx(s,{children:T})]})},h={args:{variant:"info"},render:function(i){const[o,c]=y.useState(!0);return o?e.jsxs(t,{...i,dismiss:{label:"Dismiss recipe notice",onDismiss:()=>c(!1)},children:[e.jsx(b,{"aria-hidden":"true"}),e.jsx(n,{children:"The recipe is ready to review"}),e.jsx(s,{children:"You can find it in your project."})]}):e.jsx(f,{emphasis:"secondary",onClick:()=>c(!0),children:"Show notice again"})}},g={render:()=>e.jsx(B,{message:"The AI provider could not be reached. Please try again later.",retry:{label:"Retry",onClick:v()},dismiss:{label:"Close",onClick:v()}})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};const Ie=["Playground","TextOnly","StatusBanners","ValidationAction","ValidationActionNarrow","ActionAndDismiss","Dismissible","FailedRequest"];export{u as ActionAndDismiss,h as Dismissible,g as FailedRequest,l as Playground,p as StatusBanners,d as TextOnly,a as ValidationAction,m as ValidationActionNarrow,Ie as __namedExportsOrder,Re as default};
