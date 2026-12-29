import{j as e,r as u}from"./iframe-eRYvOw86.js";/* empty css                      */import{B as x}from"./button-Cwz7mPT0.js";import{C as b}from"./CollapsibleCard-GIP0vQya.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C7wnkz7d.js";import"./useRender-CsxgYUPR.js";import"./useRenderElement-vnBGb2Z-.js";import"./Indicator-D2ACu0Ah.js";import"./cn-a2cGjBH1.js";import"./Button-CmmZCCVx.js";import"./useButton-CamXUw3F.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BQZ1XA5L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DUK9XLgS.js";import"./createLucideIcon-Bs1u60wE.js";import"./Typography-CCAf-t-p.js";import"./tooltip-Be_QgU_P.js";/* empty css                 */import"./overlay-anchored-TaYj5xPM.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-FewZ-dIl.js";import"./ReactStore-B28Qn3cC.js";import"./index-pX3PtzFR.js";import"./index-Cut7TVVc.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BVRH_-Gm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgTEqoyK.js";import"./with-selector-BQugqNFU.js";import"./FloatingRootStore-B-zDFNG9.js";import"./useOpenChangeComplete-CuCfZQ_w.js";import"./useAnimationFrame-HZjBZgyl.js";import"./useOnMount-ZHsuRraI.js";import"./useTimeout-DsJP0p7K.js";import"./useTransitionStatus-R4AAsuWI.js";import"./store-DPNfrg8V.js";import"./useValueAsRef-LVfBWa3I.js";import"./useBaseUiId-BjyiwiDb.js";import"./safePolygon-DhmV_mLk.js";import"./useFocus-d4S-Bua9.js";import"./usePopupHandleStore-CTial31r.js";import"./FloatingPortalLite-VD2AYGWU.js";import"./usePositioner-B7_Ax7nQ.js";import"./DirectionContext-nbmJR6IC.js";import"./as-child-button-D28jqS93.js";import"./overlay-events-Jqxd6fdY.js";/* empty css                            */import"./PopoverPopup-BC8_NNVX.js";import"./useTriggerFocusGuards-BMFwRuDj.js";import"./useOpenInteractionType-eligYheW.js";import"./useValueChanged-DX_JfOQS.js";import"./inertValue-gkMjGiqx.js";import"./useTriggerSwitchTransition-BUjXAMQy.js";import"./useAnchoredPopupScrollLock-BKQLPNbk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D2Hf5Kdy.js";import"./PreviewCardPopup-D_YX-oe9.js";import"./use-group-length-DZIqjTFc.js";import"./useTranslation-DhxWwZQn.js";import"./chevron-down-BSI7D47D.js";const{expect:o,userEvent:r,within:y}=__STORYBOOK_MODULE_TEST__;function w(a){const[t,n]=u.useState(a.open??!0),[f,v]=u.useState("No header action yet.");return u.useEffect(()=>n(a.open??!0),[a.open]),e.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[e.jsx(b,{...a,open:t,onOpenChange:h=>{n(h),a.onOpenChange?.(h)},actions:e.jsx(x,{variant:a.toggleVariant??"outline",size:"sm",onClick:()=>v("Header action selected."),children:"Add item"})}),e.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",a.collapsible===!1||t?"visible":"hidden","."]})]})}const Ve={title:"Components/Surfaces/Collapsible Card",component:b,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and an optional disclosure. Use open and onOpenChange to control it or defaultOpen to set its initial state. Setting collapsible to false keeps the body visible. The small icon-only Button uses outline by default. Choose toggleVariant=ghost for a borderless disclosure alongside other ghost controls. Supply a descriptive toggleAriaLabel so the button announces the section and its expanded state. Choose bodyOverflow=scroll-x for a wide table with a fixed header or hidden for a bounded body. Omit bodyOverflow for the usual document flow."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:e.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},bodyOverflow:{control:"inline-radio",options:["hidden","scroll-x"]},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},toggleVariant:{control:"inline-radio",options:["outline","ghost"],if:{arg:"collapsible",eq:!0},table:{defaultValue:{summary:"outline"}}},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:a=>e.jsx(w,{...a})},s={},i={args:{open:!1}},l={args:{collapsible:!1,open:!1}},c={args:{title:e.jsxs("div",{children:[e.jsx("strong",{children:"Specification"}),e.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},d={render:a=>e.jsx(b,{...a,open:void 0,defaultOpen:!1})},p={play:async({canvasElement:a})=>{const t=y(a);await o(t.getByRole("button",{name:"Toggle formula details"})).toHaveAttribute("data-emphasis","tertiary"),await r.click(t.getByRole("button",{name:"Add item"})),await o(t.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await r.click(t.getByRole("button",{name:"Toggle formula details"})),await o(t.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await r.click(t.getByRole("button",{name:"Toggle formula details"})),await o(t.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}},m={args:{title:"Composition",bodyOverflow:"scroll-x",children:e.jsxs("table",{className:"pf-story-collapsible-card-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Ingredient"}),e.jsx("th",{children:"Quantity before processing"}),e.jsx("th",{children:"Quantity after processing"}),e.jsx("th",{children:"Share of final batch"})]})}),e.jsx("tbody",{children:e.jsxs("tr",{children:[e.jsx("td",{children:"Rolled oats"}),e.jsx("td",{children:"2 kg"}),e.jsx("td",{children:"2 kg"}),e.jsx("td",{children:"20%"})]})})]})},play:async({canvasElement:a})=>{const t=y(a),n=t.getByRole("table");await o(n.parentElement).toHaveAttribute("data-body-overflow","scroll-x"),await r.click(t.getByRole("button",{name:"Toggle formula details"})),await o(t.queryByRole("table")).toBeNull(),await r.click(t.getByRole("button",{name:"Toggle formula details"})),await o(t.getByRole("table")).toBeVisible()}},g={args:{title:"Processing flow",bodyOverflow:"hidden",toggleVariant:"ghost",toggleAriaLabel:"Toggle processing flow"},play:async({canvasElement:a})=>{const t=y(a),n=t.getByRole("button",{name:"Toggle processing flow"});await o(n).toHaveAttribute("data-emphasis","ghost"),await o(n).toHaveAttribute("aria-expanded","true"),n.focus(),await r.keyboard("{Enter}"),await o(n).toHaveAttribute("aria-expanded","false"),await o(t.getByRole("status")).toHaveTextContent("Body is hidden."),await r.keyboard(" "),await o(n).toHaveAttribute("aria-expanded","true"),await o(t.getByRole("status")).toHaveTextContent("Body is visible.")}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
    await expect(canvas.getByRole("button", {
      name: "Toggle formula details"
    })).toHaveAttribute("data-emphasis", "tertiary");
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
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Processing flow",
    bodyOverflow: "hidden",
    toggleVariant: "ghost",
    toggleAriaLabel: "Toggle processing flow"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", {
      name: "Toggle processing flow"
    });
    await expect(toggle).toHaveAttribute("data-emphasis", "ghost");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    toggle.focus();
    await userEvent.keyboard("{Enter}");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByRole("status")).toHaveTextContent("Body is hidden.");
    await userEvent.keyboard(" ");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("status")).toHaveTextContent("Body is visible.");
  }
}`,...g.parameters?.docs?.source}}};const _e=["Playground","InitiallyCollapsed","StaticCard","CustomHeader","Uncontrolled","IndependentActions","ScrollingTable","ClippedBody"];export{g as ClippedBody,c as CustomHeader,p as IndependentActions,i as InitiallyCollapsed,s as Playground,m as ScrollingTable,l as StaticCard,d as Uncontrolled,_e as __namedExportsOrder,Ve as default};
