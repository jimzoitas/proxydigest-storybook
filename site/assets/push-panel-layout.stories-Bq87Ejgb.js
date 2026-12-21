import{j as r}from"./iframe-BmByrr4k.js";import{P as m}from"./push-panel-layout-CkBL4Z_I.js";import{T as s}from"./text-EoE8Fgl4.js";import{B as p}from"./button-CyPDkL2b.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-Dsku1Chc.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-C7D8AY8y.js";import"./ReactStore-_Syk8YGd.js";import"./index-DmV6dYil.js";import"./index-CwVL2OWv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BifPFf0I.js";import"./useIsoLayoutEffect-y9zYCbI9.js";import"./useRenderElement-CfYZvgoT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DNqVLOCM.js";import"./with-selector-BKTtyo5F.js";import"./FloatingRootStore-Fm0xhTKI.js";import"./useOpenChangeComplete-BcmCRlcX.js";import"./useAnimationFrame-BZ3rQzxo.js";import"./useOnMount-YcWfIKnH.js";import"./useTimeout-DQdmNlAx.js";import"./useTransitionStatus-HDGJAzXy.js";import"./store-BVPEdeLH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C9YDvKq3.js";import"./useBaseUiId-jbywS4kT.js";import"./safePolygon-DuvU5AMw.js";import"./useFocus-Doacxioh.js";import"./usePopupHandleStore-ifvmwZBK.js";import"./FloatingPortalLite-Da5_-kUs.js";import"./usePositioner-viivgkqg.js";import"./DirectionContext-D1rFwH0B.js";import"./useRender-C8ubuo-j.js";import"./indicator-BbhpF3Oc.js";import"./Button-kIJ-NXAc.js";import"./useButton-DROOd3Sf.js";import"./loader-circle-BmXIy2Zn.js";import"./createLucideIcon-BQUw3Uu4.js";const te={title:"Design System Package/Push Panel Layout",component:m,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(s,{children:"Panel content"})}),children:r.jsx(s,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},o={},t={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(s,{children:"Continue browsing documents with the preview open."})}},n={args:{toolbarGap:"comfortable"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    placement: "end",
    defaultOpen: true,
    toolbar: ({
      open,
      toggle
    }) => <Button emphasis="secondary" aria-expanded={open} onClick={toggle}>
        Preview
      </Button>,
    panel: ({
      open
    }) => <aside aria-label="Preview" hidden={!open}>
        The selected document appears here.
      </aside>,
    children: <Text>Continue browsing documents with the preview open.</Text>
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    toolbarGap: "comfortable"
  }
}`,...n.parameters?.docs?.source}}};const ae=["Playground","OpenByDefault","Preview","CollectionInset"];export{n as CollectionInset,t as OpenByDefault,o as Playground,a as Preview,ae as __namedExportsOrder,te as default};
