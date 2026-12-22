import{j as r}from"./iframe-DS38tlwA.js";import{P as m}from"./push-panel-layout-BFoAu2w3.js";import{T as p}from"./text-R3IqmF5b.js";import{B as s}from"./button-DG4ZlF34.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-BhsLvrLn.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-NevY1d4P.js";import"./ReactStore-wVlTanvr.js";import"./index-woNNJcVp.js";import"./index-BVyozNeY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-8kWFBmGR.js";import"./useIsoLayoutEffect-D3-usqtk.js";import"./useRenderElement-DhT0WgEh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-nnyMRiJU.js";import"./with-selector-qgj8eU0E.js";import"./FloatingRootStore-DWTq_RwN.js";import"./useOpenChangeComplete-BH5pI6rK.js";import"./useAnimationFrame-BboKuPlh.js";import"./useOnMount-Dd8B6dOM.js";import"./useTimeout-Dzw9xdNq.js";import"./useTransitionStatus-CPuZAShk.js";import"./store-CXbDNlSx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BtW20yCi.js";import"./useBaseUiId-CU9BbGyA.js";import"./safePolygon-DSXWwRD2.js";import"./useFocus-gBsq5RNF.js";import"./usePopupHandleStore-D3MYV5ny.js";import"./FloatingPortalLite-BD1XrpWY.js";import"./usePositioner-NEsAVv8F.js";import"./DirectionContext-C3_Dp3lr.js";import"./useRender-CqMLDYTE.js";import"./loader-circle-Cn1P_sLs.js";import"./createLucideIcon-B5f6it8c.js";import"./sparkle-f_BflR4E.js";import"./plus-DJE7y1po.js";import"./sparkles-YyatQjZu.js";import"./indicator-kaZSzoLd.js";import"./Button-Dl31Z0Ob.js";import"./useButton-92HJYP5o.js";const ie={title:"Design System Package/Push Panel Layout",component:m,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:i})=>r.jsx(s,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(p,{children:"Panel content"})}),children:r.jsx(p,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},o={},t={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:i})=>r.jsx(s,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(p,{children:"Continue browsing documents with the preview open."})}},n={args:{toolbarGap:"comfortable"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};const pe=["Playground","OpenByDefault","Preview","CollectionInset"];export{n as CollectionInset,t as OpenByDefault,o as Playground,a as Preview,pe as __namedExportsOrder,ie as default};
