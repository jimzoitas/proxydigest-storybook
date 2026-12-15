import{j as e}from"./iframe-q0WhMuJd.js";/* empty css                      */import{D as g}from"./DetailHeader-B_mpl3SZ.js";import{D as m}from"./DetailSection-D4qLxsjD.js";import{D as v}from"./DetailTable-CuOah7EP.js";import{K as h}from"./KeyValueList-BWqAeYC6.js";import{T as c}from"./Typography-p7YweJux.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./table-D9dYfbwV.js";import"./useTranslation-Chm3IC9c.js";import"./collapsible-Dli1ChLe.js";import"./as-child-button-C8Sq_Q2s.js";import"./slot-CklJry_t.js";import"./useRender-ppjRKn2R.js";import"./useRenderElement-BNez6mGm.js";import"./CollapsiblePanel-gdZ6aZI8.js";import"./useIsoLayoutEffect-ZAIUo9gj.js";import"./useCollapsiblePanel-Bw1bx7Ff.js";import"./useControlled-DeuBmxKT.js";import"./useBaseUiId-Ba44lrUY.js";import"./reason-parts-BApRw-7F.js";import"./useTransitionStatus-BCZCHHV2.js";import"./useAnimationFrame-BMx7XtIl.js";import"./useOnMount-D_fyzMOM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-h-atwNiu.js";import"./useValueAsRef-DqQEw2Jk.js";import"./useOpenChangeComplete-DFI2w5Ja.js";import"./index-CQNygJfV.js";import"./index-BM6qMXs5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BE9lIOfk.js";import"./chevron-down-ClV1moSk.js";import"./createLucideIcon-B6Bqyevd.js";import"./dot-DGRYmlOL.js";import"./tooltip-BEzEo37V.js";/* empty css                 */import"./overlay-anchored-CznevVtV.js";import"./numeric-defaults-DQKumqOc.js";import"./TooltipProvider-zX93iRbG.js";import"./ReactStore-BndZaRuA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-aUSE7rvp.js";import"./with-selector-DekU50WY.js";import"./FloatingRootStore-DDVu3xzn.js";import"./element-BwB3TpQJ.js";import"./store-CIOaRZ9Q.js";import"./safePolygon-C89XfYZP.js";import"./useFocus-BLaI9yyM.js";import"./usePopupHandleStore-CvsGHaDY.js";import"./FloatingPortalLite-P6RY5toE.js";import"./usePositioner-BYu3euXx.js";import"./DirectionContext-kptREd4i.js";import"./overlay-events-bXr20kjv.js";/* empty css                            */import"./PopoverPopup-DzhuZWny.js";import"./useTriggerFocusGuards-PKv1Fg0U.js";import"./useOpenInteractionType-C67Z91u4.js";import"./useValueChanged-B-E6eZMM.js";import"./inertValue-DxQrpCx0.js";import"./useTriggerSwitchTransition-eJUJqGRg.js";import"./useAnchoredPopupScrollLock-BaJL8unI.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DztKt7Xx.js";import"./PreviewCardPopup-BLfk-go0.js";import"./use-group-length-CKEw6p3c.js";const{expect:l,userEvent:u,within:y}=__STORYBOOK_MODULE_TEST__,x=[{label:"Owner",value:"Product team"},{label:"Ingredients",value:["Oat flour","Water"]},{label:"Batch size",value:"100 kg"}];function d({variant:t,empty:a,showDescription:r,showTable:b}){return e.jsxs("div",{className:"pf-story-spacious-stack",children:[e.jsx(g,{title:e.jsx(c,{variant:"title",children:"Oat recipe"}),subtitle:e.jsx(c,{variant:"subtitle",children:"Draft formulation"}),description:r?"A representative detail view using the actual shared header, section and value components.":void 0}),e.jsx(m,{title:"Details",subtitle:"Labels remain visible while values change",children:e.jsx(h,{items:a?[]:x,variant:t},`${t}-${a}`)}),b&&e.jsx(m,{title:"Composition",children:e.jsx(v,{columns:[{id:"amount",header:"Amount"},{id:"unit",header:"Unit"}],rows:a?[]:[{label:"Initial ingredients",isHeader:!0,values:{}},{label:"Oat flour",indentLevel:1,values:{amount:"20",unit:"kg"}},{label:"Water",indentLevel:1,values:{amount:"80",unit:"kg"}}],emptyMessage:"No composition rows"})})]})}const Ke={title:"Patterns/Detail Content",component:d,subcomponents:{DetailHeader:g,DetailSection:m,KeyValueList:h,DetailTable:v},tags:["autodocs"],args:{variant:"default",empty:!1,showDescription:!0,showTable:!0},argTypes:{variant:{control:"inline-radio",options:["default","compact"]}},parameters:{docs:{description:{component:"Shared record-reading composition used by real entity detail views. DetailHeader forwards its div ref and renders title/subtitle nodes plus optional description; its legacy avatar props are accepted but currently have no rendered avatar. DetailSection forwards a div ref and provides optional title/subtitle around children. KeyValueList forwards a div ref, supports default one-column and compact two-column layouts, and initially opens multi-value disclosures. The disclosure trigger retains the label and toggles its values by keyboard or pointer; it does not edit data. DetailTable maps column IDs to row values, supports explicit group rows and indentation, uses a dash for missing values, and exposes an empty message. These are presentation parts; fetch, permissions, mutations, heading levels and business formatting belong to the host. This family reuses existing primitives and does not introduce a new service or control API."}}},render:t=>e.jsx(d,{...t})},i={},o={args:{variant:"compact"}},s={args:{empty:!0},play:async({canvasElement:t})=>{await l(y(t).getByText("No composition rows")).toBeVisible()}},n={play:async({canvasElement:t})=>{const r=y(t).getByRole("button",{name:"Ingredients"});await l(r).toHaveAttribute("aria-expanded","true"),r.focus(),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","false"),await u.keyboard("{Enter}"),await l(r).toHaveAttribute("aria-expanded","true")}},p={render:t=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"Header provides entity identity and supporting description."}),e.jsx("li",{children:"Sections group authored headings with values or a detail table."}),e.jsx("li",{children:"Multi-value disclosures preserve their label while collapsed."}),e.jsx("li",{children:"Detail table group rows and indentation express the host's hierarchy."})]}),e.jsx(d,{...t})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "compact"
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    empty: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText("No composition rows")).toBeVisible();
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole("button", {
      name: "Ingredients"
    });
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>Header provides entity identity and supporting description.</li>
        <li>Sections group authored headings with values or a detail table.</li>
        <li>Multi-value disclosures preserve their label while collapsed.</li>
        <li>
          Detail table group rows and indentation express the host's hierarchy.
        </li>
      </ol>
      <DetailContentExample {...args} />
    </div>
}`,...p.parameters?.docs?.source}}};const Me=["Playground","Compact","Empty","Disclosure","Anatomy"];export{p as Anatomy,o as Compact,n as Disclosure,s as Empty,i as Playground,Me as __namedExportsOrder,Ke as default};
