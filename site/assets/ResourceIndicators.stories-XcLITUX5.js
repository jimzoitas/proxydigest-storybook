import{j as e}from"./iframe-CzpW173f.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-jy9qSeti.js";import{P as l}from"./PermissionIcons-BRDU_tje.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-BmIgCFd7.js";import"./tooltip-B-ENhH5L.js";/* empty css                 */import"./overlay-anchored-BUhT_ugC.js";import"./numeric-defaults-DiayYBSE.js";import"./slot-CHkpYpHz.js";import"./useRender-BIMEW8xC.js";import"./useRenderElement-CDFnWESz.js";import"./TooltipProvider-DdDKmBDh.js";import"./ReactStore-CQaJgFAH.js";import"./index-CEzLPitI.js";import"./index-BIQeTK83.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dx51_rqx.js";import"./useIsoLayoutEffect-DINw2wbv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BeMVJLU-.js";import"./with-selector-DGjZVxgu.js";import"./FloatingRootStore-CVmwK-VA.js";import"./useOpenChangeComplete-B-F7-Vv6.js";import"./useAnimationFrame-Qs_UOnus.js";import"./useOnMount-DB7Wc4PX.js";import"./useTimeout-CRnBbclo.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CxlKZozH.js";import"./store-C5VXsyJu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-jLnKnzZL.js";import"./useBaseUiId-CEDkNPsR.js";import"./safePolygon-BYCbBMCG.js";import"./useFocus-CcEAbMt5.js";import"./usePopupHandleStore-BWr_uHnj.js";import"./FloatingPortalLite-BifSj9Rb.js";import"./usePositioner-Dcaioc86.js";import"./DirectionContext-BZAQtWcF.js";import"./as-child-button-DH5STwmr.js";import"./overlay-events-C8krc75d.js";/* empty css                            */import"./PopoverPopup-jM74DldF.js";import"./useButton-C0VOfb7x.js";import"./useTriggerFocusGuards-XCveqctV.js";import"./useOpenInteractionType-CINXpXPA.js";import"./useValueChanged-BQe0aSIf.js";import"./inertValue-DjEMFdnZ.js";import"./useTriggerSwitchTransition-BEqoE9Xy.js";import"./useAnchoredPopupScrollLock-DlJl78B6.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DzKpQNX0.js";import"./PreviewCardPopup-C4KvN5tv.js";import"./use-group-length-R4NklB4H.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-BxQmZLYz.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-D_HMYkAt.js";import"./createLucideIcon-Dkh4xIlP.js";import"./factory-NoaZujyJ.js";import"./roleColors-Bo-0yU7V.js";import"./useTranslation-DUNn0Exu.js";import"./user-star-YqqlI0ep.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
