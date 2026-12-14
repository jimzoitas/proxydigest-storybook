import{j as e}from"./iframe-91xs5pTf.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-SbfNMNnU.js";import{P as l}from"./PermissionIcons-BMcIKiMn.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-BwR_JTM_.js";import"./tooltip-C7aN8XRl.js";/* empty css                 */import"./overlay-anchored-q4KKbWwY.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-BRBHjsNr.js";import"./useRender-k9Ws8iiY.js";import"./useRenderElement-DMF2Q5C4.js";import"./TooltipProvider-BT-jS7iR.js";import"./ReactStore-CGTCMmKM.js";import"./index-COZn_8Aq.js";import"./index-BMJFfxKM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DVCrse32.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DOAVR-JX.js";import"./with-selector-q06zRp3H.js";import"./FloatingRootStore-Cp1Sw8kb.js";import"./useOpenChangeComplete-B6oVjlg2.js";import"./useAnimationFrame-C-ipZOnK.js";import"./useOnMount-DaPlvlcM.js";import"./useTimeout-puo15w67.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BBgZOXbd.js";import"./store-DpAoKZLm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-vWV1JUUv.js";import"./useBaseUiId-CUEUsB7D.js";import"./safePolygon-VqSR2wcJ.js";import"./useFocus-DcWvuV7c.js";import"./usePopupHandleStore--nzGg9Ij.js";import"./FloatingPortalLite-CvKnilYI.js";import"./usePositioner-BcnjToqP.js";import"./DirectionContext-DQZY7wdQ.js";import"./as-child-button-CM_N30Pg.js";import"./overlay-events-DJwyi6aR.js";/* empty css                            */import"./PopoverPopup-BAJKdQRW.js";import"./useButton-6k004Mdy.js";import"./useTriggerFocusGuards-CQar0GI4.js";import"./useOpenInteractionType-Dd2a4UvH.js";import"./useValueChanged-AOuWlG3a.js";import"./inertValue-BJDctQdm.js";import"./useTriggerSwitchTransition-Do16HzKJ.js";import"./useAnchoredPopupScrollLock-QQ8loZTN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C-wGb8d9.js";import"./PreviewCardPopup-D7ZinMSV.js";import"./use-group-length-DcxiQFmi.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-BY-C_jRq.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-BTEoBb6G.js";import"./createLucideIcon-D4aq0Afk.js";import"./factory-CAOHygSu.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-DbX1A_Ik.js";import"./user-star-gxe6-FWx.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
