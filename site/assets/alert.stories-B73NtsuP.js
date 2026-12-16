import{j as e,r as j}from"./iframe-CBFBASTT.js";import{A as i,a as t,b as s,I as D}from"./alert-CLv-af51.js";import{C as x}from"./circle-alert-KVbfUp67.js";import{T as S}from"./triangle-alert-DXum-2R8.js";import{I as b}from"./info-DCk_OsWl.js";import{C}from"./circle-check-D9FG-_YK.js";import{T as y}from"./text-Vq5n0bTI.js";import{B as A}from"./button-CMWZ_94h.js";import"./preload-helper-PPVm8Dsz.js";import"./x-ClNCIP4W.js";import"./createLucideIcon-CLSovulM.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-CxLc__m7.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CcigYuOh.js";import"./ReactStore-ByXrNI9n.js";import"./index-DkjV9x0V.js";import"./index-C0LP1Lar.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Db9EcnzK.js";import"./useIsoLayoutEffect-Coo2ZGp-.js";import"./useRenderElement-D0RNHffh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DX_AmNoy.js";import"./with-selector-DRq93-o4.js";import"./FloatingRootStore-B_lrpcYk.js";import"./useOpenChangeComplete-D7HkGxRA.js";import"./useAnimationFrame-CI5C8O8l.js";import"./useOnMount-sxZUuf2z.js";import"./useTimeout-7RhhU_wR.js";import"./useTransitionStatus-BlrcH0f8.js";import"./store-eSj2gryD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-O51JXI4l.js";import"./useBaseUiId-WLWqp5mb.js";import"./safePolygon-jC_8czbS.js";import"./useFocus-egyOfxpG.js";import"./usePopupHandleStore-DZSTibqD.js";import"./FloatingPortalLite-cQ3o8bat.js";import"./usePositioner-DS4RpLp3.js";import"./DirectionContext-GW0Lu9Zd.js";import"./useRender-Dl2fNLBo.js";import"./indicator-B81RxG-Z.js";import"./Button-7ZP8TOii.js";import"./useButton-C7LhZ1wn.js";import"./loader-circle-DaAvVsAs.js";const{expect:k,fn:v,userEvent:B,within:V}=__STORYBOOK_MODULE_TEST__,Be={title:"Design System Package/Alert",component:i,parameters:{controls:{include:["variant"]}},args:{variant:"default"},argTypes:{variant:{control:"select",options:["default","destructive","warning","info","success"]}},render:r=>e.jsxs(i,{...r,children:[e.jsx(x,{"aria-hidden":"true"}),e.jsx(t,{children:"Prices changed since your last save"}),e.jsx(s,{children:e.jsx("p",{children:"Review the ingredient costs before you export the recipe."})})]})},l={},d={render:r=>e.jsxs(i,{...r,children:[e.jsx(t,{children:"Draft saved"}),e.jsx(s,{children:"Only you can see it until you share it."})]})},m={render:()=>e.jsxs(e.Fragment,{children:[e.jsxs(i,{variant:"warning",children:[e.jsx(S,{"aria-hidden":"true"}),e.jsx(t,{children:"Some ingredients are missing a price"}),e.jsx(s,{children:"Check the ingredient costs before exporting."})]}),e.jsxs(i,{variant:"info",children:[e.jsx(b,{"aria-hidden":"true"}),e.jsx(t,{children:"This recipe is shared with your team"})]}),e.jsxs(i,{variant:"success",children:[e.jsx(C,{"aria-hidden":"true"}),e.jsx(t,{children:"The recipe has been saved"})]})]})},T="Some values need a second look, but they will not stop you from continuing.",a={args:{variant:"warning"},argTypes:{variant:{options:["warning","destructive"]}},render:function(n){const[o,c]=j.useState(1),f=n.variant==="destructive";return e.jsxs(i,{...n,action:e.jsxs(e.Fragment,{children:[e.jsxs(y,{variant:"subtitle",tone:"muted",children:[o," of 3"]}),e.jsx(A,{emphasis:"tertiary",onClick:()=>c(w=>w%3+1),children:"View issue"})]}),children:[e.jsx(x,{"aria-hidden":"true"}),e.jsx(s,{children:e.jsx(y,{tone:f?"danger":"warning",children:f?"There are conflicting values in the form — please fix them before you can continue.":T})})]})},play:async({canvasElement:r})=>{const n=V(r);n.getByRole("button",{name:"View issue"}).focus(),await B.keyboard("{Enter}"),await k(n.getByText("2 of 3")).toBeVisible()}},p={...a,decorators:[r=>e.jsx("div",{className:"pf-alert-story-narrow",children:e.jsx(r,{})})]},u={args:{variant:"warning"},render:r=>e.jsxs(i,{...r,action:e.jsx(A,{size:"small",emphasis:"tertiary",onClick:v(),children:"Review ingredient details"}),dismiss:{label:"Dismiss review notice",onDismiss:v()},children:[e.jsx(x,{"aria-hidden":"true"}),e.jsx(t,{children:"Review needed"}),e.jsx(s,{children:T})]})},h={args:{variant:"info"},render:function(n){const[o,c]=j.useState(!0);return o?e.jsxs(i,{...n,dismiss:{label:"Dismiss recipe notice",onDismiss:()=>c(!1)},children:[e.jsx(b,{"aria-hidden":"true"}),e.jsx(t,{children:"The recipe is ready to review"}),e.jsx(s,{children:"You can find it in your project."})]}):e.jsx(A,{emphasis:"secondary",onClick:()=>c(!0),children:"Show notice again"})}},g={render:()=>e.jsx(D,{message:"The AI provider could not be reached. Please try again later.",retry:{label:"Retry",onClick:v()},dismiss:{label:"Close",onClick:v()}})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <Alert {...args}>
      <AlertTitle>Draft saved</AlertTitle>
      <AlertDescription>
        Only you can see it until you share it.
      </AlertDescription>
    </Alert>
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <>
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
        <AlertTitle>The recipe has been saved</AlertTitle>
      </Alert>
    </>
}`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
          <Text tone={blocking ? "danger" : "warning"}>
            {blocking ? "There are conflicting values in the form — please fix them before you can continue." : validationMessage}
          </Text>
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
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...ValidationAction,
  decorators: [Story => <div className="pf-alert-story-narrow">
        <Story />
      </div>]
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};const Ve=["Playground","TextOnly","StatusBanners","ValidationAction","ValidationActionNarrow","ActionAndDismiss","Dismissible","FailedRequest"];export{u as ActionAndDismiss,h as Dismissible,g as FailedRequest,l as Playground,m as StatusBanners,d as TextOnly,a as ValidationAction,p as ValidationActionNarrow,Ve as __namedExportsOrder,Be as default};
