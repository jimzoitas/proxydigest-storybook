import{j as r}from"./iframe-RWLuQ0a3.js";import{T as p,c as d,a as m,b as l}from"./tooltip-C8dqvjVN.js";import{B as c}from"./button-CMfRZoC0.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-D6yFP6_I.js";import"./ReactStore-CySpTapN.js";import"./index-DCoMgvT_.js";import"./index-2-WZalbS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-zY6kwNI0.js";import"./useIsoLayoutEffect-CyikaVzG.js";import"./useRenderElement-D4yMunA_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D3YI_77A.js";import"./with-selector-UKznGIJp.js";import"./FloatingRootStore-WWJMNVBy.js";import"./useOpenChangeComplete-BZc_Q-hf.js";import"./useAnimationFrame-GGA6eLII.js";import"./useOnMount-4UcIsMnh.js";import"./useTimeout-C7OGoksD.js";import"./useTransitionStatus-BXeJyxnv.js";import"./store-C-9ZqDRu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CIn9AVQq.js";import"./useBaseUiId-DaUpx7IG.js";import"./safePolygon-BUmBwIyO.js";import"./useFocus-KudqZVOb.js";import"./usePopupHandleStore-Cjpfynhp.js";import"./FloatingPortalLite-De2rWjGr.js";import"./usePositioner-DybfV0wY.js";import"./DirectionContext-DMf1X8QK.js";import"./loader-circle-CX5ixyGz.js";import"./createLucideIcon-D8Rx1YoL.js";import"./sparkle-B4ZkWjfx.js";import"./plus-DalfWKQ3.js";import"./sparkles-BsfqvbWx.js";import"./indicator-Clhxa98v.js";import"./Button-7UiIeN4Q.js";import"./useButton-BS8EdsUW.js";const mr={title:"Design System Package/Tooltip",component:p,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},a={},n={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(d,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(p,{children:[r.jsx(m,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:u,nearEdge:h}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":h||void 0,children:r.jsx(d,{delay:g,children:r.jsxs(p,{defaultOpen:u,children:[r.jsx(m,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(u))})})}const s={render:()=>r.jsx(d,{children:r.jsxs(p,{children:[r.jsx(m,{render:r.jsx(c,{emphasis:"secondary"}),children:"Oats · 42.5%"}),r.jsx(l,{variant:"card",children:r.jsx("div",{className:"pf-tooltip-story-summary",children:"Oats contribute 4.25 g of the 10 g total."})})]})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Read-only chart details, with the popup bounded by the available space.",...s.parameters?.docs?.description}}};const lr=["Playground","Open","NearScreenEdge","DelayGroup","ChartSummary"];export{s as ChartSummary,i as DelayGroup,t as NearScreenEdge,n as Open,a as Playground,lr as __namedExportsOrder,mr as default};
