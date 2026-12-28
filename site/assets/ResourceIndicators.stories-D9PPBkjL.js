import{j as e}from"./iframe-CWT8Fsp-.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-vz_XypEA.js";import{P as l}from"./PermissionIcons-U1Vzzjz5.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-Dql0gYXO.js";import"./tooltip-BA6J54Cn.js";/* empty css                 */import"./overlay-anchored-Cd4lOIM_.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-BEEJjsKr.js";import"./useRender-DtjCEldY.js";import"./useRenderElement-C-4xE0Tj.js";import"./TooltipProvider-DUvlrGN9.js";import"./ReactStore-ynz4KxX4.js";import"./index-DgmKe9t2.js";import"./index-CWXQirQB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CWbMNCow.js";import"./useIsoLayoutEffect-VsLsfPk5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIpmqs2k.js";import"./with-selector-BIjRgZQ-.js";import"./FloatingRootStore-gQjdyyuN.js";import"./useOpenChangeComplete-VHPLWzMe.js";import"./useAnimationFrame-DQkhMjpF.js";import"./useOnMount-4Fe3eXBu.js";import"./useTimeout-MgtvuwX8.js";import"./useTransitionStatus-BGHBi9tQ.js";import"./store-nevYmwNe.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DDcj5vKZ.js";import"./useBaseUiId-CO02bo3d.js";import"./safePolygon-FcpdVg_Z.js";import"./useFocus-CigDy9W_.js";import"./usePopupHandleStore-Cgamlkr_.js";import"./FloatingPortalLite-C_hCUef9.js";import"./usePositioner-B_5HIfZd.js";import"./DirectionContext-D4Bhp0so.js";import"./as-child-button-CdD33pwj.js";import"./overlay-events-C2v5YSm2.js";/* empty css                            */import"./PopoverPopup-D03DnROs.js";import"./useButton-GmnsL-s4.js";import"./useTriggerFocusGuards-BT5PwDdb.js";import"./useOpenInteractionType-5-ghL4X7.js";import"./useValueChanged-VsjMvpcE.js";import"./inertValue-K5M7N8sp.js";import"./useTriggerSwitchTransition-DoLxlsVc.js";import"./useAnchoredPopupScrollLock-B9HpiL2C.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DcQBLkj3.js";import"./PreviewCardPopup-DSYZCEUI.js";import"./use-group-length-6pW5wUX0.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-DZvmLK4a.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./globe-Bbj6d_qm.js";import"./createLucideIcon-C4HzpD4h.js";import"./factory-BEnmWwrR.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-CnIGzZmF.js";import"./user-star-Bxqmt97y.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const qe={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
