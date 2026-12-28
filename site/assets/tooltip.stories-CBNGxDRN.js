import{j as r}from"./iframe-CZYXov9P.js";import{T as a,c as l,a as c,b as m}from"./tooltip-DaeHa5wH.js";import{B as u}from"./button-D72G0_y6.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-BByk0VGs.js";import"./ReactStore-BWHBA7OI.js";import"./index-qqs3jrHD.js";import"./index-B4bYgqv-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-_38d1tBM.js";import"./useIsoLayoutEffect-BG3bqcnA.js";import"./useRenderElement-C88YytSA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLX5dtfz.js";import"./with-selector-DdFjKt5H.js";import"./FloatingRootStore-ClyfcUv-.js";import"./useOpenChangeComplete-CNyXWUc9.js";import"./useAnimationFrame-DQ1Ck22J.js";import"./useOnMount-BuCKk5Ka.js";import"./useTimeout-BnD7fZD4.js";import"./useTransitionStatus-RcdWyG8G.js";import"./store-BvO1PRRU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B4iSPVF9.js";import"./useBaseUiId-DTFqjkTF.js";import"./safePolygon-ByJ7R1Xh.js";import"./useFocus-1jSjBk2-.js";import"./usePopupHandleStore-CLJk3QDz.js";import"./FloatingPortalLite-BAEkAdJm.js";import"./usePositioner--z6Q7cwv.js";import"./DirectionContext-BrbNk4qZ.js";import"./loader-circle-CeQqr5-X.js";import"./createLucideIcon-DaXqdCyH.js";import"./sparkle-Deb1Eiw-.js";import"./plus-BvaLMX4J.js";import"./sparkles-CPS7w0kT.js";import"./indicator-Btp3zkcO.js";import"./Button-C8to5FqA.js";import"./useButton-ZZa8EQIy.js";const cr={title:"Design System Package/Tooltip",component:a,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:e=>r.jsx(x,{...e})},d={},p={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:e})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(l,{delay:e,children:["Bold","Italic","Underline","Link"].map(o=>r.jsxs(a,{children:[r.jsx(c,{render:r.jsx(u,{emphasis:"secondary"}),children:o}),r.jsx(m,{children:`Format as ${o.toLowerCase()}`})]},o))})})};function x({side:e,align:o,delay:h,open:g,nearEdge:y}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":y||void 0,children:r.jsx(l,{delay:h,children:r.jsxs(a,{defaultOpen:g,children:[r.jsx(c,{render:r.jsx(u,{emphasis:"secondary"}),children:"Details"}),r.jsx(m,{side:e,align:o,children:"Keyboard and pointer description"})]},String(g))})})}const n={render:()=>r.jsx(l,{children:r.jsxs(a,{children:[r.jsx(c,{render:r.jsx(u,{emphasis:"secondary"}),children:"Oats · 42.5%"}),r.jsx(m,{variant:"card",children:r.jsx("div",{className:"pf-tooltip-story-summary",children:"Oats contribute 4.25 g of the 10 g total."})})]})})},s={render:()=>r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":!0,children:r.jsx(l,{children:r.jsxs(a,{defaultOpen:!0,children:[r.jsx(c,{render:r.jsx(u,{emphasis:"secondary"}),children:"Other contributors · 12%"}),r.jsx(m,{variant:"card",align:"end",children:r.jsxs("div",{className:"pf-tooltip-story-summary",children:[r.jsx("strong",{children:"Other contributors"}),r.jsx("p",{children:"Energy contribution"}),r.jsx("p",{children:"Oat bar"}),r.jsx("p",{children:"Per 100 g"}),r.jsx("strong",{children:"12%"}),r.jsxs("dl",{children:[r.jsx("dt",{children:"Contributes"}),r.jsx("dd",{children:"48 kcal"}),r.jsx("dt",{children:"Total recipe energy"}),r.jsx("dd",{children:"400 kcal"})]}),r.jsx("p",{children:"Ingredients below 6%"}),r.jsxs("ul",{children:[r.jsx("li",{children:"Almonds · 5%"}),r.jsx("li",{children:"Honey · 4%"}),r.jsx("li",{children:"Sesame · 3%"})]})]})})]})})})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...p.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
tooltip straight away. Hover across the toolbar to try it.`,...i.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source},description:{story:"Read-only chart details, with the popup bounded by the available space.",...n.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-tooltip-story-frame" data-near-edge>
      <TooltipProvider>
        <Tooltip defaultOpen>
          <TooltipTrigger render={<Button emphasis="secondary" />}>
            Other contributors · 12%
          </TooltipTrigger>
          <TooltipContent variant="card" align="end">
            <div className="pf-tooltip-story-summary">
              <strong>Other contributors</strong>
              <p>Energy contribution</p>
              <p>Oat bar</p>
              <p>Per 100 g</p>
              <strong>12%</strong>
              <dl>
                <dt>Contributes</dt>
                <dd>48 kcal</dd>
                <dt>Total recipe energy</dt>
                <dd>400 kcal</dd>
              </dl>
              <p>Ingredients below 6%</p>
              <ul>
                <li>Almonds · 5%</li>
                <li>Honey · 4%</li>
                <li>Sesame · 3%</li>
              </ul>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
}`,...s.parameters?.docs?.source},description:{story:"The 30rem ceiling yields to available space. Keep the full breakdown reachable outside the tooltip.",...s.parameters?.docs?.description}}};const mr=["Playground","Open","NearScreenEdge","DelayGroup","ChartSummary","GroupedContributors"];export{n as ChartSummary,i as DelayGroup,s as GroupedContributors,t as NearScreenEdge,p as Open,d as Playground,mr as __namedExportsOrder,cr as default};
