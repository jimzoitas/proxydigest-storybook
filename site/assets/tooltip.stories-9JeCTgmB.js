import{j as r}from"./iframe-yIhSlcuK.js";import{T as p,c as d,a as l,b as m}from"./tooltip-BV_uuyTm.js";import{B as c}from"./button-CiarX0FZ.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-CAxVy5mJ.js";import"./ReactStore-CRwvXT9T.js";import"./index-Y4p19Vab.js";import"./index-kToMZJJs.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DAprvRA2.js";import"./useIsoLayoutEffect-rHwyMDpf.js";import"./useRenderElement-CwkcOV9B.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BlmNARWe.js";import"./with-selector-CXWnBSGX.js";import"./FloatingRootStore-BmDN3wso.js";import"./useOpenChangeComplete-CLJ5plyY.js";import"./useAnimationFrame-CEkCk-7y.js";import"./useOnMount-CvC6ii5B.js";import"./useTimeout-Cdiq6E_6.js";import"./useTransitionStatus-BVi0KJTv.js";import"./store-D1KvaNz_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Dkuvnyzj.js";import"./useBaseUiId-B2lTwNQi.js";import"./safePolygon-49aIUWdK.js";import"./useFocus-B2t-AtsC.js";import"./usePopupHandleStore-1nKDLnOk.js";import"./FloatingPortalLite-DOHmDiMn.js";import"./usePositioner-DgyNskIs.js";import"./DirectionContext-z7_rgODM.js";import"./indicator-BxvzOPmm.js";import"./Button-CZl-10NI.js";import"./useButton-Ck2ohobw.js";import"./loader-circle-BWutFZaI.js";import"./createLucideIcon-BSpqh-gR.js";const nr={title:"Design System Package/Tooltip",component:p,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},a={},n={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(d,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(p,{children:[r.jsx(l,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(m,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:u,nearEdge:h}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":h||void 0,children:r.jsx(d,{delay:g,children:r.jsxs(p,{defaultOpen:u,children:[r.jsx(l,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(m,{side:o,align:e,children:"Keyboard and pointer description"})]},String(u))})})}const s={render:()=>r.jsx(d,{children:r.jsxs(p,{children:[r.jsx(l,{render:r.jsx(c,{emphasis:"secondary"}),children:"Oats · 42.5%"}),r.jsx(m,{variant:"card",children:r.jsx("div",{className:"pf-tooltip-story-summary",children:"Oats contribute 4.25 g of the 10 g total."})})]})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
tooltip straight away. Hover across the toolbar to try it.`,...i.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button emphasis="secondary" />}>
          Oats · 42.5%
        </TooltipTrigger>
        <TooltipContent variant="card">
          <div className="pf-tooltip-story-summary">
            Oats contribute 4.25 g of the 10 g total.
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
}`,...s.parameters?.docs?.source},description:{story:"Read-only chart details, with the popup bounded by the available space.",...s.parameters?.docs?.description}}};const pr=["Playground","Open","NearScreenEdge","DelayGroup","ChartSummary"];export{s as ChartSummary,i as DelayGroup,t as NearScreenEdge,n as Open,a as Playground,pr as __namedExportsOrder,nr as default};
