import{j as e,r as v}from"./iframe-CxMNS0z3.js";import{c as p}from"./cn-M6QGW1UD.js";import{B as m}from"./button-CaK9-lmU.js";import{X as x}from"./x-DiDsdqyI.js";import{C as A}from"./circle-alert-OrCiarSK.js";import{T as j}from"./triangle-alert-BFA7vd_g.js";import{I as h}from"./info-3GYUHmCI.js";import{C as y}from"./circle-check-CCadGH1D.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./indicator-BQzz9eV2.js";import"./Button-D9A7k9aL.js";import"./useButton-DGiXYbLq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B2xhW-0j.js";import"./useRenderElement-CgYAsuUV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DXuQekBy.js";import"./createLucideIcon-BsY0jMre.js";function s({className:r,variant:i="default",children:o,dismiss:t,role:f=i==="info"||i==="success"?"status":"alert",...g}){return e.jsx("div",{role:f,className:p("pf-alert",r),"data-variant":i,"data-dismissible":t?!0:void 0,...g,children:t?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"pf-alert-content",children:o}),e.jsx(m,{emphasis:"ghost",iconOnly:!0,size:"xxsmall","aria-label":t.label,onClick:t.onDismiss,children:e.jsx(x,{"aria-hidden":"true"})})]}):o})}function n({className:r,...i}){return e.jsx("div",{className:p("pf-alert-heading",r),...i})}function a({className:r,...i}){return e.jsx("div",{className:p("pf-alert-description",r),...i})}s.__docgenInfo={description:`An inline message with an optional leading icon, title and description.
Info and success are polite status updates. Pass a role explicitly to choose urgency.`,methods:[],displayName:"Alert",props:{variant:{required:!1,tsType:{name:"union",raw:`| "default"
| "destructive"
| "warning"
| "info"
| "success"`,elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"destructive"'},{name:"literal",value:'"warning"'},{name:"literal",value:'"info"'},{name:"literal",value:'"success"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},dismiss:{required:!1,tsType:{name:"signature",type:"object",raw:"{ label: string; onDismiss: () => void }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"onDismiss",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}}]}},description:"Optional close action. The host supplies the translated button label and removes the banner."},role:{defaultValue:{value:'variant === "info" || variant === "success" ? "status" : "alert"',computed:!1},required:!1}}};n.__docgenInfo={description:"",methods:[],displayName:"AlertTitle"};a.__docgenInfo={description:"",methods:[],displayName:"AlertDescription"};const z={title:"Design System Package/Alert",component:s,parameters:{controls:{include:["variant"]}},args:{variant:"default"},argTypes:{variant:{control:"select",options:["default","destructive","warning","info","success"]}},render:r=>e.jsxs(s,{...r,children:[e.jsx(A,{"aria-hidden":"true"}),e.jsx(n,{children:"Prices changed since your last save"}),e.jsx(a,{children:e.jsx("p",{children:"Review the ingredient costs before you export the recipe."})})]})},l={},c={render:r=>e.jsxs(s,{...r,children:[e.jsx(n,{children:"Draft saved"}),e.jsx(a,{children:"Only you can see it until you share it."})]})},d={render:()=>e.jsxs(e.Fragment,{children:[e.jsxs(s,{variant:"warning",children:[e.jsx(j,{"aria-hidden":"true"}),e.jsx(n,{children:"Some ingredients are missing a price"}),e.jsx(a,{children:"Check the ingredient costs before exporting."})]}),e.jsxs(s,{variant:"info",children:[e.jsx(h,{"aria-hidden":"true"}),e.jsx(n,{children:"This recipe is shared with your team"})]}),e.jsxs(s,{variant:"success",children:[e.jsx(y,{"aria-hidden":"true"}),e.jsx(n,{children:"The recipe has been saved"})]})]})},u={args:{variant:"info"},render:function(i){const[o,t]=v.useState(!0);return o?e.jsxs(s,{...i,dismiss:{label:"Dismiss recipe notice",onDismiss:()=>t(!1)},children:[e.jsx(h,{"aria-hidden":"true"}),e.jsx(n,{children:"The recipe is ready to review"}),e.jsx(a,{children:"You can find it in your project."})]}):e.jsx(m,{emphasis:"secondary",onClick:()=>t(!0),children:"Show notice again"})}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <Alert {...args}>
      <AlertTitle>Draft saved</AlertTitle>
      <AlertDescription>
        Only you can see it until you share it.
      </AlertDescription>
    </Alert>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};const X=["Playground","TextOnly","StatusBanners","Dismissible"];export{u as Dismissible,l as Playground,d as StatusBanners,c as TextOnly,X as __namedExportsOrder,z as default};
