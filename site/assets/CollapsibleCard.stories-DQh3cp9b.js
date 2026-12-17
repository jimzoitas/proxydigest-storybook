import{j as e,r as u}from"./iframe-BO8qwF3U.js";/* empty css                      */import{B as x}from"./button-CWjRUTQO.js";import{C as b}from"./CollapsibleCard-DCB32Dsg.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DrkhncW8.js";import"./useRender-CqLjSR56.js";import"./useRenderElement-CQTZMYhI.js";import"./Indicator-BdNTJxyn.js";import"./cn-a2cGjBH1.js";import"./Button-pyGV5H6S.js";import"./useButton-ByW4Oq1S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CGVokDqC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BMd8Pvcj.js";import"./createLucideIcon-DBy6UvyE.js";import"./Typography-C1N4Xi46.js";import"./tooltip-CDFtYcig.js";/* empty css                 */import"./overlay-anchored-D-C54V76.js";import"./numeric-defaults-C4vUe1JI.js";import"./TooltipProvider-CCkoXjL8.js";import"./ReactStore-v6qU-lRC.js";import"./index-BmjRwF56.js";import"./index-CLQWh1hF.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bnjx8ex8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CI4ExhLb.js";import"./with-selector-92Sr4bnX.js";import"./FloatingRootStore-DvNI61_t.js";import"./useOpenChangeComplete-BjNp8Xyx.js";import"./useAnimationFrame-Cg75LZEs.js";import"./useOnMount-v9iYAIih.js";import"./useTimeout-BOz7Mrvq.js";import"./useTransitionStatus-Kd0RIg5w.js";import"./store-CMS19Kdq.js";import"./useValueAsRef-CU6rYCiB.js";import"./useBaseUiId-CRMKEYDc.js";import"./safePolygon-DQ8-1cH7.js";import"./useFocus-S7d_z8Pi.js";import"./usePopupHandleStore-DL3hP92D.js";import"./FloatingPortalLite-Dqk1IbrT.js";import"./usePositioner-Dm0_QklR.js";import"./DirectionContext--aLiqhlN.js";import"./as-child-button-YLQOt2Yz.js";import"./overlay-events-DXf-7Cyv.js";/* empty css                            */import"./PopoverPopup-Bto7cBHu.js";import"./useTriggerFocusGuards-Xs4-5xh5.js";import"./useOpenInteractionType-CxEopp-b.js";import"./useValueChanged-BPVPwnDN.js";import"./inertValue-DK4AOO8V.js";import"./useTriggerSwitchTransition-DEZScqhx.js";import"./useAnchoredPopupScrollLock-Dn_Obi8a.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bsh8RSE7.js";import"./PreviewCardPopup-BEDyy4D2.js";import"./use-group-length-CPXwUHax.js";import"./useTranslation-B4ku_A5i.js";import"./chevron-down-CECGmE4P.js";const{expect:o,userEvent:r,within:y}=__STORYBOOK_MODULE_TEST__;function w(a){const[t,n]=u.useState(a.open??!0),[f,v]=u.useState("No header action yet.");return u.useEffect(()=>n(a.open??!0),[a.open]),e.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[e.jsx(b,{...a,open:t,onOpenChange:h=>{n(h),a.onOpenChange?.(h)},actions:e.jsx(x,{variant:a.toggleVariant??"outline",size:"sm",onClick:()=>v("Header action selected."),children:"Add item"})}),e.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",a.collapsible===!1||t?"visible":"hidden","."]})]})}const Ve={title:"Components/Surfaces/Collapsible Card",component:b,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and an optional disclosure. Use open and onOpenChange to control it or defaultOpen to set its initial state. Setting collapsible to false keeps the body visible. The small icon-only Button uses outline by default. Choose toggleVariant=ghost for a borderless disclosure alongside other ghost controls. Supply a descriptive toggleAriaLabel so the button announces the section and its expanded state. Choose bodyOverflow=scroll-x for a wide table with a fixed header or hidden for a bounded body. Omit bodyOverflow for the usual document flow."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:e.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},bodyOverflow:{control:"inline-radio",options:["hidden","scroll-x"]},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},toggleVariant:{control:"inline-radio",options:["outline","ghost"],if:{arg:"collapsible",eq:!0},table:{defaultValue:{summary:"outline"}}},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:a=>e.jsx(w,{...a})},s={},i={args:{open:!1}},l={args:{collapsible:!1,open:!1}},c={args:{title:e.jsxs("div",{children:[e.jsx("strong",{children:"Specification"}),e.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},d={render:a=>e.jsx(b,{...a,open:void 0,defaultOpen:!1})},p={play:async({canvasElement:a})=>{const t=y(a);await o(t.getByRole("button",{name:"Toggle formula details"})).toHaveAttribute("data-emphasis","tertiary"),await r.click(t.getByRole("button",{name:"Add item"})),await o(t.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await r.click(t.getByRole("button",{name:"Toggle formula details"})),await o(t.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await r.click(t.getByRole("button",{name:"Toggle formula details"})),await o(t.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}},m={args:{title:"Composition",bodyOverflow:"scroll-x",children:e.jsxs("table",{className:"pf-story-collapsible-card-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Ingredient"}),e.jsx("th",{children:"Quantity before processing"}),e.jsx("th",{children:"Quantity after processing"}),e.jsx("th",{children:"Share of final batch"})]})}),e.jsx("tbody",{children:e.jsxs("tr",{children:[e.jsx("td",{children:"Rolled oats"}),e.jsx("td",{children:"2 kg"}),e.jsx("td",{children:"2 kg"}),e.jsx("td",{children:"20%"})]})})]})},play:async({canvasElement:a})=>{const t=y(a),n=t.getByRole("table");await o(n.parentElement).toHaveAttribute("data-body-overflow","scroll-x"),await r.click(t.getByRole("button",{name:"Toggle formula details"})),await o(t.queryByRole("table")).toBeNull(),await r.click(t.getByRole("button",{name:"Toggle formula details"})),await o(t.getByRole("table")).toBeVisible()}},g={args:{title:"Processing flow",bodyOverflow:"hidden",toggleVariant:"ghost",toggleAriaLabel:"Toggle processing flow"},play:async({canvasElement:a})=>{const t=y(a),n=t.getByRole("button",{name:"Toggle processing flow"});await o(n).toHaveAttribute("data-emphasis","ghost"),await o(n).toHaveAttribute("aria-expanded","true"),n.focus(),await r.keyboard("{Enter}"),await o(n).toHaveAttribute("aria-expanded","false"),await o(t.getByRole("status")).toHaveTextContent("Body is hidden."),await r.keyboard(" "),await o(n).toHaveAttribute("aria-expanded","true"),await o(t.getByRole("status")).toHaveTextContent("Body is visible.")}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
