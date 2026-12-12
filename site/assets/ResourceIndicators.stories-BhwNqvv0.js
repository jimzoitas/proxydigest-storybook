import{j as e}from"./iframe-BPGouvLw.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-BPklpRMT.js";import{P as l}from"./PermissionIcons-BhsJFHh9.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-CWcYtaEc.js";import"./tooltip-C4tgX0iJ.js";/* empty css                 */import"./overlay-anchored-DH6YI3zU.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-BLBvDpcC.js";import"./useRender-u_enCu_s.js";import"./useRenderElement-BbhTPWob.js";import"./TooltipProvider-a_W4fjJQ.js";import"./ReactStore-BYxRumDQ.js";import"./index-BcRuAIKh.js";import"./index-auf59AFv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DeNH6qh5.js";import"./useIsoLayoutEffect-Dx9FNnYd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-U4rjPJG0.js";import"./with-selector-DtaI40IU.js";import"./FloatingRootStore-CabiR0Hq.js";import"./useOpenChangeComplete-CTcHSCpk.js";import"./useAnimationFrame-BhPbIPxK.js";import"./useOnMount-CZ9jfaz0.js";import"./useTimeout-CNmWIG4t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DszJV1Uw.js";import"./store-C0vU-cPa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DLcJ6GLm.js";import"./useBaseUiId-BfYoEHC1.js";import"./safePolygon-cJhix0jm.js";import"./useFocus-r0Yl0f4W.js";import"./usePopupHandleStore-DBGs3dai.js";import"./FloatingPortalLite-6ztb8Jtx.js";import"./usePositioner-BcQAQZrL.js";import"./DirectionContext-Cg4h4JR4.js";import"./as-child-button-CWxBRgiG.js";import"./overlay-events-_xRz62wh.js";/* empty css                            */import"./PopoverPopup-CnarSsCq.js";import"./useButton-BcBEsQqy.js";import"./useTriggerFocusGuards-D2fzYlkx.js";import"./useOpenInteractionType-ZsVARkNu.js";import"./useValueChanged-I8Bpo_Wk.js";import"./inertValue-ByZ4NeJy.js";import"./useTriggerSwitchTransition-C0OIZJzN.js";import"./useAnchoredPopupScrollLock-Ct1fBuO-.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dhvwknrl.js";import"./PreviewCardPopup-BpENKyE2.js";import"./use-group-length-unjItbAq.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-DTMMOk94.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-_iwcFgBQ.js";import"./createLucideIcon-CHu2mqGg.js";import"./factory-BxRRyEra.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-BoQzvRFO.js";import"./user-star-Bu_X8W9y.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    source: "organization",
    role: "viewer"
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    role: "manager"
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    source: "unknown",
    role: "unknown"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector('[tabindex="0"]')).not.toBeInTheDocument();
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const marker = within(canvasElement).getByLabelText("Proxy equipment");
    await expect(marker).toHaveAttribute("tabindex", "0");
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>The host supplies the resource label.</li>
        <li>A source icon identifies Proxy or organization ownership.</li>
        <li>Permission icons distinguish editing from access management.</li>
        <li>
          Focus reveals each localized explanation without triggering an action.
        </li>
      </ol>
      <ResourceIndicatorsExample {...args} />
    </div>
}`,...p.parameters?.docs?.source}}};const Ie=["Playground","Organization","AccessManager","Unknown","NamedSource","Anatomy"];export{n as AccessManager,p as Anatomy,s as NamedSource,t as Organization,i as Playground,a as Unknown,Ie as __namedExportsOrder,Ae as default};
