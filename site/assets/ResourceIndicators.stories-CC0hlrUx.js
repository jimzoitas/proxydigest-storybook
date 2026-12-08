import{j as e}from"./iframe-DLNFL_o8.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-BrO-5JKC.js";import{P as l}from"./PermissionIcons-NoCowGDS.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-Q2QzFWfc.js";import"./tooltip-DRGycZHM.js";/* empty css                 */import"./overlay-anchored-CujBXqY3.js";import"./numeric-defaults-BpAJhb5R.js";import"./slot-0I2QiHkm.js";import"./useRender-ClNN4CTJ.js";import"./useRenderElement-DQHwk9OL.js";import"./TooltipProvider-BrxajKYE.js";import"./ReactStore-BaGh-yO_.js";import"./index-D2Kc0C8N.js";import"./index-DP-Dpp26.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dy-t-7AA.js";import"./useIsoLayoutEffect-DylZTG0L.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DIYuifnq.js";import"./with-selector-ChBtnuEC.js";import"./FloatingRootStore-BcdvgP0Z.js";import"./useOpenChangeComplete-DqlFH3FD.js";import"./useAnimationFrame-CYZe-dlQ.js";import"./useOnMount-CXxKKdZd.js";import"./useTimeout-ClTxbQpQ.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BV5IGC-x.js";import"./store-h6NNQ3sq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Xl_eab5f.js";import"./useBaseUiId-Cseqhopy.js";import"./safePolygon-CeF4sa6r.js";import"./useFocus-BfGVM356.js";import"./usePopupHandleStore-BbQPrRJZ.js";import"./FloatingPortalLite-DPdffMOn.js";import"./usePositioner-e29y-Bip.js";import"./DirectionContext-CEWxU5kL.js";import"./as-child-button-DtCAb3dR.js";import"./overlay-events-CwZ6Erku.js";/* empty css                            */import"./PopoverPopup-C1wcPOks.js";import"./useButton-pbsDKlJO.js";import"./useTriggerFocusGuards-KXJ3HGzp.js";import"./useOpenInteractionType-CDnm5vUD.js";import"./useValueChanged-B-DKwdKg.js";import"./inertValue-DTwiBmmM.js";import"./useTriggerSwitchTransition-CEMvBmq0.js";import"./useAnchoredPopupScrollLock-C9MJ0N2c.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C6J0ilC1.js";import"./PreviewCardPopup-nsHqBFi5.js";import"./use-group-length-Ca0Rsj9E.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-DuBUz9Gk.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-BGO9Jc3X.js";import"./createLucideIcon-Hj_18kPi.js";import"./factory-uLXTiuGt.js";import"./roleColors-Bx9EG5q-.js";import"./useTranslation-ks8a9mu8.js";import"./user-star-ChQbtx6n.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
