import{j as e,r as g}from"./iframe-BaHxLDyn.js";import{A as r,a as i,b as c,I as A}from"./alert-DG9Q_5BX.js";import{C as x}from"./circle-alert-BW1EVrUE.js";import{T as f}from"./triangle-alert-BM-8z4db.js";import{I as p}from"./info-CUHpc3nr.js";import{C as j}from"./circle-check-xa04NY1j.js";import{B as y}from"./button-DOpyNWxF.js";import"./preload-helper-PPVm8Dsz.js";import"./x-mRFUA-0z.js";import"./createLucideIcon-D025h-zU.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-CwlPJxjo.js";import"./Button-4a-wU9PJ.js";import"./useButton-DuY-3va6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Btq2XAFZ.js";import"./useRenderElement-hxtVL_gF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B8cPouG_.js";const{fn:m}=__STORYBOOK_MODULE_TEST__,K={title:"Design System Package/Alert",component:r,parameters:{controls:{include:["variant"]}},args:{variant:"default"},argTypes:{variant:{control:"select",options:["default","destructive","warning","info","success"]}},render:s=>e.jsxs(r,{...s,children:[e.jsx(x,{"aria-hidden":"true"}),e.jsx(i,{children:"Prices changed since your last save"}),e.jsx(c,{children:e.jsx("p",{children:"Review the ingredient costs before you export the recipe."})})]})},n={},t={render:s=>e.jsxs(r,{...s,children:[e.jsx(i,{children:"Draft saved"}),e.jsx(c,{children:"Only you can see it until you share it."})]})},a={render:()=>e.jsxs(e.Fragment,{children:[e.jsxs(r,{variant:"warning",children:[e.jsx(f,{"aria-hidden":"true"}),e.jsx(i,{children:"Some ingredients are missing a price"}),e.jsx(c,{children:"Check the ingredient costs before exporting."})]}),e.jsxs(r,{variant:"info",children:[e.jsx(p,{"aria-hidden":"true"}),e.jsx(i,{children:"This recipe is shared with your team"})]}),e.jsxs(r,{variant:"success",children:[e.jsx(j,{"aria-hidden":"true"}),e.jsx(i,{children:"The recipe has been saved"})]})]})},o={args:{variant:"info"},render:function(u){const[h,d]=g.useState(!0);return h?e.jsxs(r,{...u,dismiss:{label:"Dismiss recipe notice",onDismiss:()=>d(!1)},children:[e.jsx(p,{"aria-hidden":"true"}),e.jsx(i,{children:"The recipe is ready to review"}),e.jsx(c,{children:"You can find it in your project."})]}):e.jsx(y,{emphasis:"secondary",onClick:()=>d(!0),children:"Show notice again"})}},l={render:()=>e.jsx(A,{message:"The AI provider could not be reached. Please try again later.",retry:{label:"Retry",onClick:m()},dismiss:{label:"Close",onClick:m()}})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <Alert {...args}>
      <AlertTitle>Draft saved</AlertTitle>
      <AlertDescription>
        Only you can see it until you share it.
      </AlertDescription>
    </Alert>
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <InlineErrorNotice message="The AI provider could not be reached. Please try again later." retry={{
    label: "Retry",
    onClick: fn()
  }} dismiss={{
    label: "Close",
    onClick: fn()
  }} />
}`,...l.parameters?.docs?.source}}};const L=["Playground","TextOnly","StatusBanners","Dismissible","FailedRequest"];export{o as Dismissible,l as FailedRequest,n as Playground,a as StatusBanners,t as TextOnly,L as __namedExportsOrder,K as default};
