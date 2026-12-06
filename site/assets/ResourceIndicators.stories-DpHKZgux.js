import{j as e}from"./iframe-C5hSGEMd.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-DCtIQHkO.js";import{P as l}from"./PermissionIcons-C1ukPZG5.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-YVDKcA_i.js";import"./tooltip-B-wYlXS1.js";/* empty css                 */import"./overlay-anchored-BoBW_I4X.js";import"./numeric-defaults-BpAJhb5R.js";import"./slot-2HwsrXjU.js";import"./useRender-D19_TQd8.js";import"./useRenderElement-91sbfstb.js";import"./TooltipProvider-BQ7woYMx.js";import"./ReactStore-ZmOVDXYN.js";import"./index-vjK8kq8c.js";import"./index-DyeoQha9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DuWnTpOt.js";import"./useIsoLayoutEffect-sf6Ri0Ko.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DgR67neW.js";import"./with-selector-BA9pvVkn.js";import"./FloatingRootStore-1LxXjCm2.js";import"./useOpenChangeComplete-Bb1ETHw5.js";import"./useAnimationFrame-DC8BapJk.js";import"./useOnMount-BXKNotY5.js";import"./useTimeout-DG2CBzix.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-bt27XNFw.js";import"./store-BdbGoYlY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-0coIDrWx.js";import"./useBaseUiId-DdbpgcLp.js";import"./safePolygon-DM3oE8uk.js";import"./useFocus-C2RIS6nG.js";import"./usePopupHandleStore-fLs6yxxb.js";import"./FloatingPortalLite-BzzZgH03.js";import"./usePositioner-DXi6UpkT.js";import"./DirectionContext-CtSI8MIl.js";import"./as-child-button-dfG98QUR.js";import"./overlay-events-B5uNlakC.js";/* empty css                            */import"./PopoverPopup-oCq594wR.js";import"./useButton-BrW_urCb.js";import"./useTriggerFocusGuards-D2bUOQUV.js";import"./useOpenInteractionType-td8pbZZB.js";import"./useValueChanged-CwexUIyj.js";import"./inertValue-CsRENXiM.js";import"./useTriggerSwitchTransition-9h5uRydJ.js";import"./useAnchoredPopupScrollLock-nZ4kqLD0.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D1JuoYcv.js";import"./PreviewCardPopup-CC7OOk0n.js";import"./use-group-length-CwMQg-P5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-DV5butm0.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-Bja19szm.js";import"./createLucideIcon-C-mYzgRz.js";import"./factory-TdMH3y60.js";import"./roleColors-Bx9EG5q-.js";import"./useTranslation-D0XTi9tA.js";import"./user-star-CcU1G5hV.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
