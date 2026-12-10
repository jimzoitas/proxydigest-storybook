import{j as e}from"./iframe-i7J4H0i-.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-BrvkLJBj.js";import{P as l}from"./PermissionIcons-DKoi0LzC.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-xzmBe55_.js";import"./tooltip-D1OZI5Ln.js";/* empty css                 */import"./overlay-anchored-CLYrSDOn.js";import"./numeric-defaults-CEb0hA8-.js";import"./slot-B-F0yDUH.js";import"./useRender-BwMPWdfR.js";import"./useRenderElement-C_4Sdob6.js";import"./TooltipProvider-BCi6pxql.js";import"./ReactStore-fjE7Ev60.js";import"./index-C9JHNWZB.js";import"./index-BqaEnZwZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BTqOeHbu.js";import"./useIsoLayoutEffect-BEGvrGLH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3kb4OBI.js";import"./with-selector-BmO_npoF.js";import"./FloatingRootStore-CThhGMP0.js";import"./useOpenChangeComplete-vcK6Zjnm.js";import"./useAnimationFrame-DwxE80BR.js";import"./useOnMount-DluwfJR1.js";import"./useTimeout-Cb6ELCpy.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BkwXnxbF.js";import"./store-DKmDz6oQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSx7kni9.js";import"./useBaseUiId-CB4Hn50s.js";import"./safePolygon-D06wCyxJ.js";import"./useFocus-DTBaCCTW.js";import"./usePopupHandleStore-B5MYUN4E.js";import"./FloatingPortalLite-QT2yztxw.js";import"./usePositioner-CThXb9Bs.js";import"./DirectionContext-UM67Wly8.js";import"./as-child-button-DKsGAs9f.js";import"./overlay-events-Ai0gMEKO.js";/* empty css                            */import"./PopoverPopup-Y7JZvwhh.js";import"./useButton-CcGZA7hR.js";import"./useTriggerFocusGuards-BUWipOYm.js";import"./useOpenInteractionType-DcDKqmg7.js";import"./useValueChanged-CcgPv7Q_.js";import"./inertValue-BtwVQ0Si.js";import"./useTriggerSwitchTransition-CC3QOdSU.js";import"./useAnchoredPopupScrollLock-BJv2kncJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CrRH0mDq.js";import"./PreviewCardPopup-ZAWv24Iz.js";import"./use-group-length-D9chhXjX.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-Cwr1IOUR.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-QcOdn4TY.js";import"./createLucideIcon-CTOGTvxC.js";import"./factory-FefD3tx4.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-DMr_TXJj.js";import"./user-star-Cac-cHyd.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
