import{j as e}from"./iframe-RWLuQ0a3.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-DiYY2_tS.js";import{P as l}from"./PermissionIcons-vtlJmr--.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-VaHsTaoR.js";import"./tooltip-gXAr_FTL.js";/* empty css                 */import"./overlay-anchored-DXuAvzT7.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-BtbxlknV.js";import"./useRender-D5bMo02X.js";import"./useRenderElement-D4yMunA_.js";import"./TooltipProvider-D6yFP6_I.js";import"./ReactStore-CySpTapN.js";import"./index-DCoMgvT_.js";import"./index-2-WZalbS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-zY6kwNI0.js";import"./useIsoLayoutEffect-CyikaVzG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D3YI_77A.js";import"./with-selector-UKznGIJp.js";import"./FloatingRootStore-WWJMNVBy.js";import"./useOpenChangeComplete-BZc_Q-hf.js";import"./useAnimationFrame-GGA6eLII.js";import"./useOnMount-4UcIsMnh.js";import"./useTimeout-C7OGoksD.js";import"./useTransitionStatus-BXeJyxnv.js";import"./store-C-9ZqDRu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CIn9AVQq.js";import"./useBaseUiId-DaUpx7IG.js";import"./safePolygon-BUmBwIyO.js";import"./useFocus-KudqZVOb.js";import"./usePopupHandleStore-Cjpfynhp.js";import"./FloatingPortalLite-De2rWjGr.js";import"./usePositioner-DybfV0wY.js";import"./DirectionContext-DMf1X8QK.js";import"./as-child-button-CvWMKnQU.js";import"./overlay-events-BIbcdnra.js";/* empty css                            */import"./PopoverPopup-VeFtKVor.js";import"./useButton-BS8EdsUW.js";import"./useTriggerFocusGuards-DTmVUTsO.js";import"./useOpenInteractionType-C6udeged.js";import"./useValueChanged-BEz-nwWe.js";import"./inertValue-Bkgh00qA.js";import"./useTriggerSwitchTransition-D4IpNOaf.js";import"./useAnchoredPopupScrollLock-3-UMa2mi.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DTU8s9Bl.js";import"./PreviewCardPopup-0W2J7HkK.js";import"./use-group-length-BgS8fp5M.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-_J4j1_gT.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-gVvfNtTj.js";import"./createLucideIcon-D8Rx1YoL.js";import"./factory-zjCSU9ms.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-BHoEoM33.js";import"./user-star-BBFqYk3n.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
