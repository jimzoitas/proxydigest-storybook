import{j as t,r as p}from"./iframe-BHTM7ICb.js";/* empty css                      */import{B as h}from"./button-D03WDxHs.js";import{C as d}from"./CollapsibleCard-ChFd7R4M.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Cvjo6Gf2.js";import"./useRender-UUjKcALz.js";import"./useRenderElement-DAc_evNv.js";import"./Indicator-DMe9DXMG.js";import"./cn-a2cGjBH1.js";import"./Button-DhaVe3Pc.js";import"./useButton-DE3X1SSh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DWYTXfjy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dr6-wuvG.js";import"./createLucideIcon-Dyjsqi2X.js";import"./Typography-Bg_vu8oA.js";import"./tooltip-WGuxIHTM.js";/* empty css                 */import"./overlay-anchored-D-MTUNCS.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-D6HmEtde.js";import"./ReactStore-j6EUT8N4.js";import"./index-c-KpwwTE.js";import"./index-BHnBPLL_.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-rs4Ho6Q4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BNECF3LD.js";import"./with-selector-B-uzoqSb.js";import"./FloatingRootStore-BZS18lq2.js";import"./useOpenChangeComplete-BakFGN74.js";import"./useAnimationFrame-BWFXTg9O.js";import"./useOnMount-D8dnaa7J.js";import"./useTimeout-DTNTl38g.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gFK3WbZy.js";import"./store-Da_0VK7u.js";import"./useValueAsRef-CRQZ4rPz.js";import"./useBaseUiId-DWTfcxuz.js";import"./safePolygon-Bn5ZXwCl.js";import"./useFocus-BghVD749.js";import"./usePopupHandleStore-B8Si4Gct.js";import"./FloatingPortalLite-C0ZzjZWB.js";import"./usePositioner-2TKNVUWI.js";import"./DirectionContext-Byd0PSVg.js";import"./as-child-button-Bv5fGdme.js";import"./overlay-events-BoFjlnqK.js";/* empty css                            */import"./PopoverPopup-BegDvYIe.js";import"./useTriggerFocusGuards-DHGTsR0y.js";import"./useOpenInteractionType-BE8N5s9f.js";import"./useValueChanged-BumPvHZR.js";import"./inertValue-1sdK9tIp.js";import"./useTriggerSwitchTransition-XPU3Ei6Z.js";import"./useAnchoredPopupScrollLock-CfO053qD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BIeCjaT1.js";import"./PreviewCardPopup-dezlBl7u.js";import"./use-group-length-DBSHiot9.js";import"./useTranslation-DyFCJ5W1.js";import"./chevron-down-C7VR9GVJ.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    collapsible: false,
    open: false
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <CollapsibleCard {...args} open={undefined} defaultOpen={false} />
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};const He=["Playground","InitiallyCollapsed","StaticCard","CustomHeader","Uncontrolled","IndependentActions"];export{s as CustomHeader,l as IndependentActions,r as InitiallyCollapsed,a as Playground,n as StaticCard,i as Uncontrolled,He as __namedExportsOrder,_e as default};
