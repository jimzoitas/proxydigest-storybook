import{j as e}from"./iframe-C_NajCmv.js";/* empty css                      */import{E as c}from"./EquipmentSourceBadge-CdIse__S.js";import{P as l}from"./PermissionIcons-boAoKY5C.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-core-F2yg7rFy.js";import"./tooltip-DPXcn1FV.js";/* empty css                 */import"./overlay-anchored-D3Zts6NB.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-BWZkYnoK.js";import"./useRender-BljVlRtP.js";import"./useRenderElement-Oky_yZGk.js";import"./TooltipProvider-BRIhHmOY.js";import"./ReactStore-AoiImyjh.js";import"./index-CS6ffT-t.js";import"./index-VV9ZD8Pt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-j7CBh-oR.js";import"./useIsoLayoutEffect-Bj64rDrn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CcbTaWZo.js";import"./with-selector-DZhfx1XJ.js";import"./FloatingRootStore-Bvjnv4X8.js";import"./useOpenChangeComplete-Dh_an8cN.js";import"./useAnimationFrame-Bz7C0rTf.js";import"./useOnMount-C2vAr-ka.js";import"./useTimeout-D1FrifUv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C31eigT1.js";import"./store-B0fGSfLv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-QHKzMfH4.js";import"./useBaseUiId-D_BajZXG.js";import"./safePolygon-BDTHIObP.js";import"./useFocus-RQnf9PLX.js";import"./usePopupHandleStore-BP_EayYV.js";import"./FloatingPortalLite-Db8jg2R2.js";import"./usePositioner-CSs8aGmG.js";import"./DirectionContext-sU5yFv96.js";import"./as-child-button-CgUH1-1W.js";import"./overlay-events-CT-Ih2KT.js";/* empty css                            */import"./PopoverPopup-7VIGOUE8.js";import"./useButton-BfMGQ_qT.js";import"./useTriggerFocusGuards-DQ522134.js";import"./useOpenInteractionType-CZGIxFvd.js";import"./useValueChanged-Ckbowpbr.js";import"./inertValue-DsPTeTQ3.js";import"./useTriggerSwitchTransition-ilO0ZESH.js";import"./useAnchoredPopupScrollLock-5OtsMAjx.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-kLoJlMCJ.js";import"./PreviewCardPopup-BYwby8Fl.js";import"./use-group-length-iHOWXoNs.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./helpers-CwBL9n-O.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./globe-CPr5UNHX.js";import"./createLucideIcon-ByL-zeXo.js";import"./factory-jMxHaU-_.js";import"./roleColors-CcMZBEXU.js";import"./useTranslation-BpiV2z6-.js";import"./user-star-Bp0Ie31G.js";const{expect:d,within:u}=__STORYBOOK_MODULE_TEST__;function m({source:o,role:r}){return e.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[e.jsx("span",{children:"Mixing equipment"}),e.jsx(c,{tenantId:o==="unknown"?null:o==="proxy"?1:42,proxyLabel:"Proxy equipment",organizationLabel:"Organization equipment"}),e.jsx(l,{permissions:r==="unknown"?void 0:{update:r==="editor",delete:!1,admin:r==="manager"}})]})}const Ae={title:"Components/Data Display/Resource Indicators",component:m,subcomponents:{EquipmentSourceBadge:c,PermissionIcons:l},tags:["autodocs"],args:{source:"proxy",role:"editor"},argTypes:{source:{control:"inline-radio",options:["proxy","organization","unknown"]},role:{control:"inline-radio",options:["viewer","editor","manager","unknown"]}},parameters:{docs:{description:{component:"Actual informational equipment-source and resource-permission indicators. EquipmentSourceBadge accepts tenantId and explicit proxyLabel/organizationLabel; null/undefined renders nothing, and the app's isProxyTenant rule chooses its icon. PermissionIcons accepts update/delete/admin: update OR delete chooses editor, otherwise viewer; admin adds the independent access-manager icon. Missing permissions renders nothing. Labels and tooltip triggers are keyboard reachable; the icons do not change permissions or navigate. The host obtains trusted permissions and appropriate tenant labels. iconSize/className remain optional presentation hooks. These are existing composed icon/tooltip primitives with no new service contract."}}},render:o=>e.jsx(m,{...o})},i={},t={args:{source:"organization",role:"viewer"}},n={args:{role:"manager"}},a={args:{source:"unknown",role:"unknown"},play:async({canvasElement:o})=>{await d(o.querySelector('[tabindex="0"]')).not.toBeInTheDocument()}},s={play:async({canvasElement:o})=>{const r=u(o).getByLabelText("Proxy equipment");await d(r).toHaveAttribute("tabindex","0")}},p={render:o=>e.jsxs("div",{className:"pf-story-stack",children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host supplies the resource label."}),e.jsx("li",{children:"A source icon identifies Proxy or organization ownership."}),e.jsx("li",{children:"Permission icons distinguish editing from access management."}),e.jsx("li",{children:"Focus reveals each localized explanation without triggering an action."})]}),e.jsx(m,{...o})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
