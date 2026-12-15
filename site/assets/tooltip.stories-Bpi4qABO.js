import{j as r}from"./iframe-D5cnU-Q5.js";import{T as n,c as m,a as d,b as l}from"./tooltip-zzY33_pB.js";import{B as c}from"./button-DOoznNje.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-2JNLM-nf.js";import"./ReactStore-aD4u01L-.js";import"./index-hOQfYw2U.js";import"./index-Dag_H3TU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CiUo_VvW.js";import"./useIsoLayoutEffect-CXfdBHlt.js";import"./useRenderElement-JCIFqEXl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BX2-GFe-.js";import"./with-selector-DutPb5GX.js";import"./FloatingRootStore-BX0oj42-.js";import"./useOpenChangeComplete-BEA2dr5x.js";import"./useAnimationFrame-D__YizHB.js";import"./useOnMount-DaYv3Fts.js";import"./useTimeout-DUghPPSd.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CGwK3W5V.js";import"./store-Bl3uI0ul.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DC5xFxBB.js";import"./useBaseUiId-BOocwKDi.js";import"./safePolygon-n589HrYv.js";import"./useFocus-BBJ-LZeG.js";import"./usePopupHandleStore-9kbEy_yz.js";import"./FloatingPortalLite-CqWKTDFR.js";import"./usePositioner-DPsd9S96.js";import"./DirectionContext-CJhLdfAX.js";import"./indicator-BFJfjywQ.js";import"./Button-DrFMoR_0.js";import"./useButton-D3s3U2v5.js";import"./loader-circle-DBAVi8DP.js";import"./createLucideIcon-B58riMH_.js";const nr={title:"Design System Package/Tooltip",component:n,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},s={},a={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(m,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(n,{children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:p,nearEdge:u}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":u||void 0,children:r.jsx(m,{delay:g,children:r.jsxs(n,{defaultOpen:p,children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(p))})})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    nearEdge: true,
    side: "right"
  }
}`,...t.parameters?.docs?.source},description:{story:"Trigger in the bottom-right corner: the tooltip flips below or beside it and shifts to stay on screen.",...t.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["delay"]
    }
  },
  render: ({
    delay
  }) => <div className="pf-tooltip-story-frame">
      <TooltipProvider delay={delay}>
        {["Bold", "Italic", "Underline", "Link"].map(label => <Tooltip key={label}>
            <TooltipTrigger render={<Button emphasis="secondary" />}>
              {label}
            </TooltipTrigger>
            <TooltipContent>{\`Format as \${label.toLowerCase()}\`}</TooltipContent>
          </Tooltip>)}
      </TooltipProvider>
    </div>
}`,...i.parameters?.docs?.source},description:{story:`A delay group: the first tooltip waits for the delay, then moving to a neighbour opens its
tooltip straight away. Hover across the toolbar to try it.`,...i.parameters?.docs?.description}}};const pr=["Playground","Open","NearScreenEdge","DelayGroup"];export{i as DelayGroup,t as NearScreenEdge,a as Open,s as Playground,pr as __namedExportsOrder,nr as default};
