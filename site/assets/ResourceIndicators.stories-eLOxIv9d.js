import{j as e}from"./iframe-BOEnA8gr.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-oc_WHbxu.js";import{P as l}from"./PermissionIcons-BtJrAsJp.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-Nu3aQlGW.js";import"./tooltip-BrL4oC4B.js";/* empty css                 */import"./overlay-anchored-DmJq4NJm.js";import"./numeric-defaults-BpAJhb5R.js";import"./slot-BS3ZGA8M.js";import"./useRender-DJHiO6IK.js";import"./useRenderElement-h5BbapaA.js";import"./TooltipProvider-BWRzSlyJ.js";import"./ReactStore-DfZQdiRv.js";import"./index-DYEBjiZI.js";import"./index-i-IDP5Na.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DZtQRUWM.js";import"./useIsoLayoutEffect-D73OTnL2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CNLsn1mY.js";import"./with-selector-CWrHTtvp.js";import"./FloatingRootStore-BKFnX7Y7.js";import"./useOpenChangeComplete-BjDIEvIK.js";import"./useAnimationFrame-BdnlagbB.js";import"./useOnMount-BAzAr9FD.js";import"./useTimeout-CnkQ_kE5.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DLmpZHM4.js";import"./store-DKGUahIN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DRlxwPWy.js";import"./useBaseUiId-DnvgBz_F.js";import"./safePolygon-DAVi2MpB.js";import"./useFocus-AHB-Mrul.js";import"./usePopupHandleStore-DOF_4U4k.js";import"./FloatingPortalLite-CtunEH4o.js";import"./usePositioner-CWU_wSfq.js";import"./DirectionContext-CYXgUp6p.js";import"./as-child-button-DUyBrpn_.js";import"./overlay-events-8sfj5F6A.js";/* empty css                            */import"./PopoverPopup-D8T26ktx.js";import"./useButton-DZ9vHv8Z.js";import"./useTriggerFocusGuards-DPlAbW1e.js";import"./useOpenInteractionType-hXqyQp1l.js";import"./useValueChanged-C9zMJjVu.js";import"./inertValue-DYuFePXx.js";import"./useTriggerSwitchTransition-BERzQFvQ.js";import"./useAnchoredPopupScrollLock-rzDUO21t.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BCULaBA8.js";import"./PreviewCardPopup-Bzdtx-xc.js";import"./use-group-length-C56Ny6CO.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-1tBga81r.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-D6YNE_TP.js";import"./createLucideIcon-DMGx33rr.js";import"./factory-ZBjy2A3h.js";import"./roleColors-Bx9EG5q-.js";import"./useTranslation-LFNquzw6.js";import"./user-star-BiguEZFu.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
