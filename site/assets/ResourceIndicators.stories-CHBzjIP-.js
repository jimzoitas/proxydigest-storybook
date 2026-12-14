import{j as e}from"./iframe-B0dnxg95.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-57jxnZUT.js";import{P as l}from"./PermissionIcons-CFKg6lxx.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-CYLK55AN.js";import"./tooltip-CvBHwC9u.js";/* empty css                 */import"./overlay-anchored-_7bkznzq.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-dlNF2Vgp.js";import"./useRender-D7GJ-Ukh.js";import"./useRenderElement-Bb3Qg_j3.js";import"./TooltipProvider-BacZPPfD.js";import"./ReactStore-wKQq4lmZ.js";import"./index-x5Qij0tS.js";import"./index-7SUBgLoJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BC1bOfl3.js";import"./useIsoLayoutEffect-DmjrvSrn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbP3mqPb.js";import"./with-selector-BzqyR66D.js";import"./FloatingRootStore-DAafvjzp.js";import"./useOpenChangeComplete-T9K1huqN.js";import"./useAnimationFrame-Cog-6ru2.js";import"./useOnMount-CcKmkGRr.js";import"./useTimeout-CNDi_50O.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DMaEG2l5.js";import"./store-DWolEDNL.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-bldhe-WH.js";import"./useBaseUiId-DjidA0ov.js";import"./safePolygon-Da-1fpXQ.js";import"./useFocus-jHgCngTI.js";import"./usePopupHandleStore-BCK1EQDH.js";import"./FloatingPortalLite-CJ67jbYD.js";import"./usePositioner-BTLGjbJl.js";import"./DirectionContext-Jsf1sgwQ.js";import"./as-child-button-p-UcbVE6.js";import"./overlay-events-BVXS_hWy.js";/* empty css                            */import"./PopoverPopup-Z4xUOAim.js";import"./useButton-Djyzxebc.js";import"./useTriggerFocusGuards-Bp-V7DZO.js";import"./useOpenInteractionType-BpxN-5Wa.js";import"./useValueChanged-B6lujmvI.js";import"./inertValue-B4clGGSY.js";import"./useTriggerSwitchTransition-B1gI4X4v.js";import"./useAnchoredPopupScrollLock-qCuLuYiD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-U2Wp2pKe.js";import"./PreviewCardPopup-DabrEIT4.js";import"./use-group-length-B_8g1a2F.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-CO1IjfMR.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-Dy-_8gPQ.js";import"./createLucideIcon-CrsPa8Pl.js";import"./factory-z9jbctsj.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-B8zoky_E.js";import"./user-star-BRVYDHmg.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
