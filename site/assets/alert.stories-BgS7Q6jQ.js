import{j as e,r as f}from"./iframe-DS38tlwA.js";import{A as i,b as n,a as s,I as B}from"./alert-DZlZTO2b.js";import{C as x}from"./circle-alert-CBS-vFXN.js";import{T as C}from"./triangle-alert-B22vyaxc.js";import{I as w}from"./info-V0tJHawo.js";import{C as S}from"./circle-check-Dw69oVzJ.js";import{T as k}from"./text-R3IqmF5b.js";import{B as A}from"./button-DG4ZlF34.js";import"./preload-helper-PPVm8Dsz.js";import"./x-DomQn2ce.js";import"./createLucideIcon-B5f6it8c.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-BhsLvrLn.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-NevY1d4P.js";import"./ReactStore-wVlTanvr.js";import"./index-woNNJcVp.js";import"./index-BVyozNeY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-8kWFBmGR.js";import"./useIsoLayoutEffect-D3-usqtk.js";import"./useRenderElement-DhT0WgEh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-nnyMRiJU.js";import"./with-selector-qgj8eU0E.js";import"./FloatingRootStore-DWTq_RwN.js";import"./useOpenChangeComplete-BH5pI6rK.js";import"./useAnimationFrame-BboKuPlh.js";import"./useOnMount-Dd8B6dOM.js";import"./useTimeout-Dzw9xdNq.js";import"./useTransitionStatus-CPuZAShk.js";import"./store-CXbDNlSx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BtW20yCi.js";import"./useBaseUiId-CU9BbGyA.js";import"./safePolygon-DSXWwRD2.js";import"./useFocus-gBsq5RNF.js";import"./usePopupHandleStore-D3MYV5ny.js";import"./FloatingPortalLite-BD1XrpWY.js";import"./usePositioner-NEsAVv8F.js";import"./DirectionContext-C3_Dp3lr.js";import"./useRender-CqMLDYTE.js";import"./loader-circle-Cn1P_sLs.js";import"./sparkle-f_BflR4E.js";import"./plus-DJE7y1po.js";import"./sparkles-YyatQjZu.js";import"./indicator-kaZSzoLd.js";import"./Button-Dl31Z0Ob.js";import"./useButton-92HJYP5o.js";const{expect:y,fn:v,userEvent:V,within:b}=__STORYBOOK_MODULE_TEST__,Re={title:"Design System Package/Alert",component:i,parameters:{controls:{include:["variant"]},docs:{description:{component:"The icon, title and description share the status color. Use success after a confirmed save, info for updates, warning for risks and destructive for failures. A short message can use the description alone. Include the outcome in words."}}},args:{variant:"default"},argTypes:{variant:{control:"select",options:["default","destructive","warning","info","success"]}},render:r=>e.jsxs(i,{...r,children:[e.jsx(x,{"aria-hidden":"true"}),e.jsx(n,{children:"Prices changed since your last save"}),e.jsx(s,{children:e.jsx("p",{children:"Review the ingredient costs before you export the recipe."})})]})},l={},d={render:r=>e.jsxs(i,{...r,children:[e.jsx(n,{children:"Draft saved"}),e.jsx(s,{children:"Only you can see it until you share it."})]})},p={render:()=>e.jsxs(e.Fragment,{children:[e.jsxs(i,{variant:"destructive",children:[e.jsx(x,{"aria-hidden":"true"}),e.jsx(s,{children:"Another edit changed this recipe. Reload it before saving."})]}),e.jsxs(i,{variant:"warning",children:[e.jsx(C,{"aria-hidden":"true"}),e.jsx(n,{children:"Some ingredients are missing a price"}),e.jsx(s,{children:"Check the ingredient costs before exporting."})]}),e.jsxs(i,{variant:"info",children:[e.jsx(w,{"aria-hidden":"true"}),e.jsx(n,{children:"This recipe is shared with your team"})]}),e.jsxs(i,{variant:"success",children:[e.jsx(S,{"aria-hidden":"true"}),e.jsx(s,{children:"Target spec saved."})]})]}),play:async({canvasElement:r})=>{const t=b(r);await y(t.getByText("Target spec saved.").closest('[role="status"]')).toBeVisible(),await y(t.getByText(/Another edit/).closest('[role="alert"]')).toBeVisible()}},j="Some values need a second look, but they will not stop you from continuing.",a={args:{variant:"warning"},argTypes:{variant:{options:["warning","destructive"]}},render:function(t){const[o,c]=f.useState(1),T=t.variant==="destructive";return e.jsxs(i,{...t,action:e.jsxs(e.Fragment,{children:[e.jsxs(k,{variant:"subtitle",tone:"muted",children:[o," of 3"]}),e.jsx(A,{emphasis:"tertiary",onClick:()=>c(D=>D%3+1),children:"View issue"})]}),children:[e.jsx(x,{"aria-hidden":"true"}),e.jsx(s,{children:T?"There are conflicting values in the form. Fix them before continuing.":j})]})},play:async({canvasElement:r})=>{const t=b(r);t.getByRole("button",{name:"View issue"}).focus(),await V.keyboard("{Enter}"),await y(t.getByText("2 of 3")).toBeVisible()}},m={...a,decorators:[r=>e.jsx("div",{className:"pf-alert-story-narrow",children:e.jsx(r,{})})]},u={args:{variant:"warning"},render:r=>e.jsxs(i,{...r,action:e.jsx(A,{size:"small",emphasis:"tertiary",onClick:v(),children:"Review ingredient details"}),dismiss:{label:"Dismiss review notice",onDismiss:v()},children:[e.jsx(x,{"aria-hidden":"true"}),e.jsx(n,{children:"Review needed"}),e.jsx(s,{children:j})]})},h={args:{variant:"info"},render:function(t){const[o,c]=f.useState(!0);return o?e.jsxs(i,{...t,dismiss:{label:"Dismiss recipe notice",onDismiss:()=>c(!1)},children:[e.jsx(w,{"aria-hidden":"true"}),e.jsx(n,{children:"The recipe is ready to review"}),e.jsx(s,{children:"You can find it in your project."})]}):e.jsx(A,{emphasis:"secondary",onClick:()=>c(!0),children:"Show notice again"})}},g={parameters:{docs:{description:{story:"Use retry.intent = 'proxy-ai' when Retry sends the prompt again. Omit the intent for ordinary retries. Dismissal stays independent."}}},render:()=>e.jsx(B,{message:"The AI provider could not be reached. Please try again later.",retry:{label:"Retry",onClick:v(),intent:"proxy-ai"},dismiss:{label:"Close",onClick:v()}})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
  parameters: {
    docs: {
      description: {
        story: "Use retry.intent = 'proxy-ai' when Retry sends the prompt again. Omit the intent for ordinary retries. Dismissal stays independent."
      }
    }
  },
  render: () => <InlineErrorNotice message="The AI provider could not be reached. Please try again later." retry={{
    label: "Retry",
    onClick: fn(),
    intent: "proxy-ai"
  }} dismiss={{
    label: "Close",
    onClick: fn()
  }} />
}`,...g.parameters?.docs?.source}}};const Oe=["Playground","TextOnly","StatusBanners","ValidationAction","ValidationActionNarrow","ActionAndDismiss","Dismissible","FailedRequest"];export{u as ActionAndDismiss,h as Dismissible,g as FailedRequest,l as Playground,p as StatusBanners,d as TextOnly,a as ValidationAction,m as ValidationActionNarrow,Oe as __namedExportsOrder,Re as default};
