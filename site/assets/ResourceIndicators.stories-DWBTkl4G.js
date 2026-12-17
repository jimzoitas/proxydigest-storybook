import{j as e}from"./iframe-DNGbE1LD.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-CCSgGp0A.js";import{P as l}from"./PermissionIcons-f0lriKjx.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-EjbbFs5F.js";import"./tooltip-DGZla_UZ.js";/* empty css                 */import"./overlay-anchored-CrZ7G3cu.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-BnEy1-2Q.js";import"./useRender-s5bscHHD.js";import"./useRenderElement-BU5eSnX0.js";import"./TooltipProvider-BPc0bhb2.js";import"./ReactStore-D6HwXnDo.js";import"./index-B22kCPBp.js";import"./index-DPFjA0pr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-TrAE7qLO.js";import"./useIsoLayoutEffect-BKkh4FrF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D07FUeZw.js";import"./with-selector-BoAQouZ1.js";import"./FloatingRootStore-C3hxUQw-.js";import"./useOpenChangeComplete-Cp1Bf1og.js";import"./useAnimationFrame-phmEvV0_.js";import"./useOnMount-COy-Y2DG.js";import"./useTimeout-g5d6-SBu.js";import"./useTransitionStatus-CtQ-HSPu.js";import"./store-DA_P7tTn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CjDRhE-R.js";import"./useBaseUiId-C4ffB2c5.js";import"./safePolygon-Bu-vTm4Z.js";import"./useFocus-CzswGqjN.js";import"./usePopupHandleStore-DiMQnzMs.js";import"./FloatingPortalLite-CO2HQfSb.js";import"./usePositioner-CV3pICWF.js";import"./DirectionContext-uT4LEA0a.js";import"./as-child-button-BnzVM2ch.js";import"./overlay-events-CHNE-1Qt.js";/* empty css                            */import"./PopoverPopup-CQFJmjuL.js";import"./useButton-DRxfknKv.js";import"./useTriggerFocusGuards-DrhNAPRK.js";import"./useOpenInteractionType-Sutm94Zu.js";import"./useValueChanged-Dd8WnPO7.js";import"./inertValue-D5oyfrrI.js";import"./useTriggerSwitchTransition-BXtNQRQr.js";import"./useAnchoredPopupScrollLock-D7sC2kZk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-N28Ly9GM.js";import"./PreviewCardPopup-CpQJUzmd.js";import"./use-group-length-OHNp3Ow_.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-BHeLqdNy.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-0Knkxs4p.js";import"./createLucideIcon-CG0royjr.js";import"./factory-Cf0NtKwJ.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-B7OMbHwO.js";import"./user-star-BMmE5e53.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Ae=["Playground","Organization","AccessManager","Unknown","NamedSource","Anatomy"];export{n as AccessManager,p as Anatomy,s as NamedSource,t as Organization,i as Playground,a as Unknown,Ae as __namedExportsOrder,qe as default};
