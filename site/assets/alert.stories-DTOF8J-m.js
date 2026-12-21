import{j as e,r as y}from"./iframe-BBISzmCI.js";import{A as t,b as n,a as s,I as B}from"./alert-CnB1Do4y.js";import{C as A}from"./circle-alert-CqGtHG4s.js";import{T as C}from"./triangle-alert-gN2eL9zS.js";import{I as b}from"./info-nl480Cmi.js";import{C as S}from"./circle-check-BhKRqK7K.js";import{T as k}from"./text-CTQklgS1.js";import{B as f}from"./button-Cn_tPoD8.js";import"./preload-helper-PPVm8Dsz.js";import"./x-Dj65AL25.js";import"./createLucideIcon-D50Xmh0v.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-CTZJKCxP.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BZBe7xgk.js";import"./ReactStore-Bb1K8Hvp.js";import"./index-C83iShbw.js";import"./index-DRdgurV_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CFO_jWR0.js";import"./useIsoLayoutEffect-K9V8E-lb.js";import"./useRenderElement-wfMbnF1W.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BJdr7SDW.js";import"./with-selector-CUXCYE9F.js";import"./FloatingRootStore-CGlYY8rR.js";import"./useOpenChangeComplete-BSeGJYrr.js";import"./useAnimationFrame-c7pv5sj5.js";import"./useOnMount-BYuI2ix4.js";import"./useTimeout-D3SxpvOQ.js";import"./useTransitionStatus-BH9lDyop.js";import"./store-PpR6QJfq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DD6NltCK.js";import"./useBaseUiId-DG92bvco.js";import"./safePolygon-Cj1t88F1.js";import"./useFocus-CWsz9ea7.js";import"./usePopupHandleStore-Dri5qEKt.js";import"./FloatingPortalLite-Boa3lr_3.js";import"./usePositioner-CCmMOhSP.js";import"./DirectionContext-CiKaytIZ.js";import"./useRender-D5pxNUx1.js";import"./indicator-Cvi9FYG6.js";import"./Button-JaNEqThB.js";import"./useButton-TGvxt90D.js";import"./loader-circle-DDITVl-3.js";const{expect:x,fn:v,userEvent:V,within:j}=__STORYBOOK_MODULE_TEST__,ke={title:"Design System Package/Alert",component:t,parameters:{controls:{include:["variant"]},docs:{description:{component:"The icon, title and description share the status color. Use success after a confirmed save, info for updates, warning for risks and destructive for failures. A short message can use the description alone. Include the outcome in words."}}},args:{variant:"default"},argTypes:{variant:{control:"select",options:["default","destructive","warning","info","success"]}},render:r=>e.jsxs(t,{...r,children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(n,{children:"Prices changed since your last save"}),e.jsx(s,{children:e.jsx("p",{children:"Review the ingredient costs before you export the recipe."})})]})},l={},d={render:r=>e.jsxs(t,{...r,children:[e.jsx(n,{children:"Draft saved"}),e.jsx(s,{children:"Only you can see it until you share it."})]})},p={render:()=>e.jsxs(e.Fragment,{children:[e.jsxs(t,{variant:"destructive",children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(s,{children:"Another edit changed this recipe. Reload it before saving."})]}),e.jsxs(t,{variant:"warning",children:[e.jsx(C,{"aria-hidden":"true"}),e.jsx(n,{children:"Some ingredients are missing a price"}),e.jsx(s,{children:"Check the ingredient costs before exporting."})]}),e.jsxs(t,{variant:"info",children:[e.jsx(b,{"aria-hidden":"true"}),e.jsx(n,{children:"This recipe is shared with your team"})]}),e.jsxs(t,{variant:"success",children:[e.jsx(S,{"aria-hidden":"true"}),e.jsx(s,{children:"Target spec saved."})]})]}),play:async({canvasElement:r})=>{const i=j(r);await x(i.getByText("Target spec saved.").closest('[role="status"]')).toBeVisible(),await x(i.getByText(/Another edit/).closest('[role="alert"]')).toBeVisible()}},T="Some values need a second look, but they will not stop you from continuing.",a={args:{variant:"warning"},argTypes:{variant:{options:["warning","destructive"]}},render:function(i){const[o,c]=y.useState(1),w=i.variant==="destructive";return e.jsxs(t,{...i,action:e.jsxs(e.Fragment,{children:[e.jsxs(k,{variant:"subtitle",tone:"muted",children:[o," of 3"]}),e.jsx(f,{emphasis:"tertiary",onClick:()=>c(D=>D%3+1),children:"View issue"})]}),children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(s,{children:w?"There are conflicting values in the form. Fix them before continuing.":T})]})},play:async({canvasElement:r})=>{const i=j(r);i.getByRole("button",{name:"View issue"}).focus(),await V.keyboard("{Enter}"),await x(i.getByText("2 of 3")).toBeVisible()}},m={...a,decorators:[r=>e.jsx("div",{className:"pf-alert-story-narrow",children:e.jsx(r,{})})]},u={args:{variant:"warning"},render:r=>e.jsxs(t,{...r,action:e.jsx(f,{size:"small",emphasis:"tertiary",onClick:v(),children:"Review ingredient details"}),dismiss:{label:"Dismiss review notice",onDismiss:v()},children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(n,{children:"Review needed"}),e.jsx(s,{children:T})]})},h={args:{variant:"info"},render:function(i){const[o,c]=y.useState(!0);return o?e.jsxs(t,{...i,dismiss:{label:"Dismiss recipe notice",onDismiss:()=>c(!1)},children:[e.jsx(b,{"aria-hidden":"true"}),e.jsx(n,{children:"The recipe is ready to review"}),e.jsx(s,{children:"You can find it in your project."})]}):e.jsx(f,{emphasis:"secondary",onClick:()=>c(!0),children:"Show notice again"})}},g={render:()=>e.jsx(B,{message:"The AI provider could not be reached. Please try again later.",retry:{label:"Retry",onClick:v()},dismiss:{label:"Close",onClick:v()}})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
