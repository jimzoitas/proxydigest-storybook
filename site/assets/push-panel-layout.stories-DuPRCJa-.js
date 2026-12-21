import{j as r}from"./iframe-BShXrneM.js";import{P as m}from"./push-panel-layout-GRZb-WRZ.js";import{T as s}from"./text-C4VVSmyM.js";import{B as p}from"./button-DIeiS19v.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-CXBSA5A8.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CTBnjZT4.js";import"./ReactStore-DsYUZiZV.js";import"./index-By73rpy1.js";import"./index-wyukhVK-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BdeZAc8Z.js";import"./useIsoLayoutEffect-DVYm4xjf.js";import"./useRenderElement-DuMzNHJd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1ncqkaL.js";import"./with-selector-DRuf0M_r.js";import"./FloatingRootStore-BM1xKx_d.js";import"./useOpenChangeComplete-DzRKlkcP.js";import"./useAnimationFrame-CJbIQ794.js";import"./useOnMount-DeHNLZXd.js";import"./useTimeout-DzScB44P.js";import"./useTransitionStatus-CxXVoRn0.js";import"./store-CrdniPdT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DesQEiyj.js";import"./useBaseUiId-8nHb-tA0.js";import"./safePolygon-DxBAJ0Jh.js";import"./useFocus-By52VOKD.js";import"./usePopupHandleStore-DkH66gze.js";import"./FloatingPortalLite-BnpSq7C0.js";import"./usePositioner-HsSXM_wV.js";import"./DirectionContext-XpQRyNOS.js";import"./useRender-u0gAJH20.js";import"./indicator-T0DrY_gm.js";import"./Button-DXBuRcX5.js";import"./useButton-Dc0Vk7TR.js";import"./loader-circle-8FhFwU7C.js";import"./createLucideIcon-_ylqrHef.js";const te={title:"Design System Package/Push Panel Layout",component:m,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(s,{children:"Panel content"})}),children:r.jsx(s,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},o={},t={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(s,{children:"Continue browsing documents with the preview open."})}},n={args:{toolbarGap:"comfortable"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
