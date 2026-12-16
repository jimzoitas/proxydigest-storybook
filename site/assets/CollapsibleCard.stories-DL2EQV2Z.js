import{j as e,r as g}from"./iframe-D8S5MNdX.js";/* empty css                      */import{B as x}from"./button-CzhQXJWj.js";import{C as y}from"./CollapsibleCard-DYKP5mVZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Cofs0stV.js";import"./useRender-X-hlYvqE.js";import"./useRenderElement-COzqWbNh.js";import"./Indicator-DQYvWCqM.js";import"./cn-a2cGjBH1.js";import"./Button-DusACOk4.js";import"./useButton-7e9uAYrm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-RMdjXVwl.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BliaaO8B.js";import"./createLucideIcon-oeGwHsPO.js";import"./Typography-CEcj413o.js";import"./tooltip-c6lExgy4.js";/* empty css                 */import"./overlay-anchored-DYRI2X9G.js";import"./numeric-defaults-Vreoz46H.js";import"./TooltipProvider-gV9zAD1Y.js";import"./ReactStore-khkqT1_0.js";import"./index-Dlpd8YPf.js";import"./index-C_FVbYJJ.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts--gFok32Y.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cufv4lSD.js";import"./with-selector-COhsLUIH.js";import"./FloatingRootStore-DhPh9M3j.js";import"./useOpenChangeComplete-BzubxjV0.js";import"./useAnimationFrame-BnvT0hf7.js";import"./useOnMount-CT5XZGJl.js";import"./useTimeout-DlcYvJKd.js";import"./useTransitionStatus-C27r3pOF.js";import"./store-ZeiAhOKC.js";import"./useValueAsRef-CiANEltO.js";import"./useBaseUiId-ClZODKae.js";import"./safePolygon-DTFqDnNE.js";import"./useFocus-Dy4LHD6z.js";import"./usePopupHandleStore-DgSMiFui.js";import"./FloatingPortalLite-Bqq6kgSr.js";import"./usePositioner-BRiQex0C.js";import"./DirectionContext-Cqj0TBgg.js";import"./as-child-button-CQlLP6Zx.js";import"./overlay-events-B7sIa7Md.js";/* empty css                            */import"./PopoverPopup-DvQKnWJN.js";import"./useTriggerFocusGuards-DEPTz5O0.js";import"./useOpenInteractionType-Bp-pZyD6.js";import"./useValueChanged-BEnagsRd.js";import"./inertValue-VfIKDnyX.js";import"./useTriggerSwitchTransition-DbVFltE3.js";import"./useAnchoredPopupScrollLock-B_ncxVpG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C_FxD68v.js";import"./PreviewCardPopup-UIKty3Td.js";import"./use-group-length-BygPbMTr.js";import"./useTranslation-D-FDuoWO.js";import"./chevron-down-CdAELv-v.js";const{expect:a,userEvent:n,within:h}=__STORYBOOK_MODULE_TEST__;function w(o){const[t,r]=g.useState(o.open??!0),[f,v]=g.useState("No header action yet.");return g.useEffect(()=>r(o.open??!0),[o.open]),e.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[e.jsx(y,{...o,open:t,onOpenChange:b=>{r(b),o.onOpenChange?.(b)},actions:e.jsx(x,{variant:"outline",size:"sm",onClick:()=>v("Header action selected."),children:"Add item"})}),e.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",o.collapsible===!1||t?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:y,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. Choose bodyOverflow=scroll-x for a wide table with a fixed header or hidden for a bounded body. Omit bodyOverflow for the usual document flow."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:e.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},bodyOverflow:{control:"inline-radio",options:["hidden","scroll-x"]},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:o=>e.jsx(w,{...o})},s={},i={args:{open:!1}},l={args:{collapsible:!1,open:!1}},c={args:{title:e.jsxs("div",{children:[e.jsx("strong",{children:"Specification"}),e.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},d={render:o=>e.jsx(y,{...o,open:void 0,defaultOpen:!1})},p={play:async({canvasElement:o})=>{const t=h(o);await n.click(t.getByRole("button",{name:"Add item"})),await a(t.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await n.click(t.getByRole("button",{name:"Toggle formula details"})),await a(t.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await n.click(t.getByRole("button",{name:"Toggle formula details"})),await a(t.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}},m={args:{title:"Composition",bodyOverflow:"scroll-x",children:e.jsxs("table",{className:"pf-story-collapsible-card-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Ingredient"}),e.jsx("th",{children:"Quantity before processing"}),e.jsx("th",{children:"Quantity after processing"}),e.jsx("th",{children:"Share of final batch"})]})}),e.jsx("tbody",{children:e.jsxs("tr",{children:[e.jsx("td",{children:"Rolled oats"}),e.jsx("td",{children:"2 kg"}),e.jsx("td",{children:"2 kg"}),e.jsx("td",{children:"20%"})]})})]})},play:async({canvasElement:o})=>{const t=h(o),r=t.getByRole("table");await a(r.parentElement).toHaveAttribute("data-body-overflow","scroll-x"),await n.click(t.getByRole("button",{name:"Toggle formula details"})),await a(t.queryByRole("table")).toBeNull(),await n.click(t.getByRole("button",{name:"Toggle formula details"})),await a(t.getByRole("table")).toBeVisible()}},u={args:{title:"Processing flow",bodyOverflow:"hidden"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    collapsible: false,
    open: false
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    title: <div>
        <strong>Specification</strong>
        <p className="pf-story-note">Custom header content</p>
      </div>
  },
  argTypes: {
    title: {
      control: false
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <CollapsibleCard {...args} open={undefined} defaultOpen={false} />
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Add item"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Header action selected. Body is visible.");
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle formula details"
    }));
    await expect(canvas.queryByText("Ingredients and specifications appear in the body.")).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle formula details"
    }));
    await expect(canvas.getByText("Ingredients and specifications appear in the body.")).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Composition",
    bodyOverflow: "scroll-x",
    children: <table className="pf-story-collapsible-card-table">
        <thead>
          <tr>
            <th>Ingredient</th>
            <th>Quantity before processing</th>
            <th>Quantity after processing</th>
            <th>Share of final batch</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rolled oats</td>
            <td>2 kg</td>
            <td>2 kg</td>
            <td>20%</td>
          </tr>
        </tbody>
      </table>
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const table = canvas.getByRole("table");
    await expect(table.parentElement).toHaveAttribute("data-body-overflow", "scroll-x");
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle formula details"
    }));
    await expect(canvas.queryByRole("table")).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle formula details"
    }));
    await expect(canvas.getByRole("table")).toBeVisible();
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Processing flow",
    bodyOverflow: "hidden"
  }
}`,...u.parameters?.docs?.source}}};const qe=["Playground","InitiallyCollapsed","StaticCard","CustomHeader","Uncontrolled","IndependentActions","ScrollingTable","ClippedBody"];export{u as ClippedBody,c as CustomHeader,p as IndependentActions,i as InitiallyCollapsed,s as Playground,m as ScrollingTable,l as StaticCard,d as Uncontrolled,qe as __namedExportsOrder,_e as default};
