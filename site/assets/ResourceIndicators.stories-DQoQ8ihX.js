import{j as e}from"./iframe-5IYIHtNU.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-I9LPWnGy.js";import{P as l}from"./PermissionIcons-CasSmv50.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-BneN37Mp.js";import"./tooltip-BJ9tQr-5.js";/* empty css                 */import"./overlay-anchored-p5lP2tfx.js";import"./numeric-defaults-CEb0hA8-.js";import"./slot-DaCJbMgb.js";import"./useRender-AcY_QFhU.js";import"./useRenderElement-C-dllOPF.js";import"./TooltipProvider-DhVhMRi3.js";import"./ReactStore-CfoSCCcH.js";import"./index-BXbg8b4M.js";import"./index-Vpo3tMQB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-EkVY7cXm.js";import"./useIsoLayoutEffect-CX8mjKUd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3cncxMi.js";import"./with-selector-Dvjg9qvS.js";import"./FloatingRootStore-D_Rm1To1.js";import"./useOpenChangeComplete-D9EMEy8Y.js";import"./useAnimationFrame-QpD_WMCt.js";import"./useOnMount-BTNjBBHR.js";import"./useTimeout-eEcWc5Tu.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CV_rUu7j.js";import"./store-CnHKYqFE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-7m00vDeO.js";import"./useBaseUiId-Bv8Qdtrh.js";import"./safePolygon-B_XUb4fj.js";import"./useFocus-B2NdjEDA.js";import"./usePopupHandleStore-DK5uOq25.js";import"./FloatingPortalLite-oKHfZ1Kk.js";import"./usePositioner-CGuB5EDq.js";import"./DirectionContext-CxSFyTcA.js";import"./as-child-button-BesUrLVe.js";import"./overlay-events-CfBfE_sY.js";/* empty css                            */import"./PopoverPopup-C-jKPXk3.js";import"./useButton-DOJY57Jv.js";import"./useTriggerFocusGuards-BKAQJSSD.js";import"./useOpenInteractionType-CIXqar07.js";import"./useValueChanged-DMSoerqt.js";import"./inertValue-CskU5aEM.js";import"./useTriggerSwitchTransition-Bu9X7aY5.js";import"./useAnchoredPopupScrollLock-Ds8hvZAS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-YBRMCMbK.js";import"./PreviewCardPopup-DX2fWEnN.js";import"./use-group-length-JX_19Woy.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-BLEINTZ8.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-G5FQ-FOs.js";import"./createLucideIcon-t7kCE7r_.js";import"./factory-CXR0TN0l.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-DFyiy7od.js";import"./user-star-B0fc-nem.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
