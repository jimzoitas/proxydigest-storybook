import{j as e}from"./iframe-YRJxU8gE.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-CIneFjyW.js";import{P as l}from"./PermissionIcons-BPc7RQz-.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-DoxLzKA4.js";import"./tooltip-B8II2BD_.js";/* empty css                 */import"./overlay-anchored-DnXB_V4b.js";import"./numeric-defaults-BpAJhb5R.js";import"./slot-DtmaXrlL.js";import"./useRender-ikfuXbbN.js";import"./useRenderElement-8x492T6t.js";import"./TooltipProvider-DKEq80UU.js";import"./ReactStore-CiILFgse.js";import"./index-Bh0OBY3s.js";import"./index-BFMQHWxK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BGAujQ2W.js";import"./useIsoLayoutEffect-3X58sVaN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-isb9BvqI.js";import"./with-selector-1DJS1frk.js";import"./FloatingRootStore-DoaIuyfV.js";import"./useOpenChangeComplete-DnKfY1Fm.js";import"./useAnimationFrame-DKCi3T6l.js";import"./useOnMount-BA8t-rR3.js";import"./useTimeout-Ch4rWnmE.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BeSikODy.js";import"./store-D8DgEj8z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DXpVHNFz.js";import"./useBaseUiId-CGamgoMf.js";import"./safePolygon-nbKLEQug.js";import"./useFocus-5y4jY71O.js";import"./usePopupHandleStore-7EvS5vHM.js";import"./FloatingPortalLite-Y8_m7b6z.js";import"./usePositioner-BDd1D-8V.js";import"./DirectionContext-C4nlndpE.js";import"./as-child-button-BR2_nTZ4.js";import"./overlay-events-CtWjuC1Y.js";/* empty css                            */import"./PopoverPopup-mBmEPs_t.js";import"./useButton-C63-WLYP.js";import"./useTriggerFocusGuards-C3eOzYM4.js";import"./useOpenInteractionType-Cs0zO_43.js";import"./useValueChanged-D7W9NKSl.js";import"./inertValue-DaQszY9P.js";import"./useTriggerSwitchTransition-mJjOrkWM.js";import"./useAnchoredPopupScrollLock-DVoiAo9Y.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BNz_zaBE.js";import"./PreviewCardPopup-BymAwNdj.js";import"./use-group-length-Bi9jPKdC.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-BB7dXyTZ.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-CozIPf0S.js";import"./createLucideIcon-9sqS3ya1.js";import"./factory-CgVqY0RM.js";import"./roleColors-Bx9EG5q-.js";import"./useTranslation-BsfNSMVc.js";import"./user-star-Dx8VaEhS.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
