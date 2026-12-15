import{j as e,r as g}from"./iframe-CUHLA5n3.js";/* empty css                      */import{B as x}from"./button-Wa7HY-k0.js";import{C as y}from"./CollapsibleCard-Ck1_4yOn.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CCyN7NjP.js";import"./useRender-BqRDaO4H.js";import"./useRenderElement-BE7jofem.js";import"./Indicator-CzBNDDA8.js";import"./cn-a2cGjBH1.js";import"./Button-Dvhri8ME.js";import"./useButton-DXYqfqRo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CSceuMEL.js";import"./createLucideIcon-DR1t2LB9.js";import"./Typography-akxoEqvz.js";import"./tooltip-WBLwBBF5.js";/* empty css                 */import"./overlay-anchored-CpJNjD6L.js";import"./numeric-defaults-BaDIK_fA.js";import"./TooltipProvider-DKVYU3eR.js";import"./ReactStore-C-0XVJ5A.js";import"./index-B-bGIMrX.js";import"./index-DPIPaQ4b.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CJH9feQU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-4VCqnoc_.js";import"./with-selector-CDjEsok9.js";import"./FloatingRootStore-CCYtIsYD.js";import"./useOpenChangeComplete-N5270bBx.js";import"./useAnimationFrame-BLcQDv82.js";import"./useOnMount-CY5FIaQ3.js";import"./useTimeout-DhqKD_6C.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Di8tVzIZ.js";import"./store-BeiOrnmn.js";import"./useValueAsRef-BsIQv08l.js";import"./useBaseUiId-D5Z4rB7B.js";import"./safePolygon-8k7EsOXa.js";import"./useFocus-DPIb_trR.js";import"./usePopupHandleStore-B2ZbqY8z.js";import"./FloatingPortalLite-ug-csIqe.js";import"./usePositioner-B03p3FUt.js";import"./DirectionContext-CVS1QAYF.js";import"./as-child-button-Bor7Hx28.js";import"./overlay-events-CtzghA8O.js";/* empty css                            */import"./PopoverPopup-DOAPjQd4.js";import"./useTriggerFocusGuards-Dk1Geq9E.js";import"./useOpenInteractionType-CESq9FT8.js";import"./useValueChanged-qc7OSVBb.js";import"./inertValue-Capxxs-P.js";import"./useTriggerSwitchTransition-B5d-8pz5.js";import"./useAnchoredPopupScrollLock-UZ2OBV_7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-F_2dbiZ6.js";import"./PreviewCardPopup-DQz3VBPA.js";import"./use-group-length-BTTaWZdx.js";import"./useTranslation-Bwk8ef2J.js";import"./chevron-down-DcoteXUe.js";const{expect:a,userEvent:n,within:h}=__STORYBOOK_MODULE_TEST__;function w(o){const[t,r]=g.useState(o.open??!0),[f,v]=g.useState("No header action yet.");return g.useEffect(()=>r(o.open??!0),[o.open]),e.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[e.jsx(y,{...o,open:t,onOpenChange:b=>{r(b),o.onOpenChange?.(b)},actions:e.jsx(x,{variant:"outline",size:"sm",onClick:()=>v("Header action selected."),children:"Add item"})}),e.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",o.collapsible===!1||t?"visible":"hidden","."]})]})}const qe={title:"Components/Surfaces/Collapsible Card",component:y,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. Choose bodyOverflow=scroll-x for a wide table with a fixed header or hidden for a bounded body. Omit bodyOverflow for the usual document flow."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:e.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},bodyOverflow:{control:"inline-radio",options:["hidden","scroll-x"]},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:o=>e.jsx(w,{...o})},s={},i={args:{open:!1}},l={args:{collapsible:!1,open:!1}},c={args:{title:e.jsxs("div",{children:[e.jsx("strong",{children:"Specification"}),e.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},p={render:o=>e.jsx(y,{...o,open:void 0,defaultOpen:!1})},d={play:async({canvasElement:o})=>{const t=h(o);await n.click(t.getByRole("button",{name:"Add item"})),await a(t.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await n.click(t.getByRole("button",{name:"Toggle formula details"})),await a(t.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await n.click(t.getByRole("button",{name:"Toggle formula details"})),await a(t.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}},m={args:{title:"Composition",bodyOverflow:"scroll-x",children:e.jsxs("table",{className:"pf-story-collapsible-card-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Ingredient"}),e.jsx("th",{children:"Quantity before processing"}),e.jsx("th",{children:"Quantity after processing"}),e.jsx("th",{children:"Share of final batch"})]})}),e.jsx("tbody",{children:e.jsxs("tr",{children:[e.jsx("td",{children:"Rolled oats"}),e.jsx("td",{children:"2 kg"}),e.jsx("td",{children:"2 kg"}),e.jsx("td",{children:"20%"})]})})]})},play:async({canvasElement:o})=>{const t=h(o),r=t.getByRole("table");await a(r.parentElement).toHaveAttribute("data-body-overflow","scroll-x"),await n.click(t.getByRole("button",{name:"Toggle formula details"})),await a(t.queryByRole("table")).toBeNull(),await n.click(t.getByRole("button",{name:"Toggle formula details"})),await a(t.getByRole("table")).toBeVisible()}},u={args:{title:"Processing flow",bodyOverflow:"hidden"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <CollapsibleCard {...args} open={undefined} defaultOpen={false} />
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};const Pe=["Playground","InitiallyCollapsed","StaticCard","CustomHeader","Uncontrolled","IndependentActions","ScrollingTable","ClippedBody"];export{u as ClippedBody,c as CustomHeader,d as IndependentActions,i as InitiallyCollapsed,s as Playground,m as ScrollingTable,l as StaticCard,p as Uncontrolled,Pe as __namedExportsOrder,qe as default};
