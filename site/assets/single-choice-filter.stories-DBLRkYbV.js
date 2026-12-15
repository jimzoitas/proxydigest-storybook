import{j as i,r as m}from"./iframe-DQpqE2pS.js";import{S as l,F as p}from"./single-choice-filter-CJPJoN1Q.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BoHNHN8_.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CJfnYMh1.js";import"./createLucideIcon-DDxnNHRJ.js";import"./AccordionPanel-Cnz7FE2s.js";import"./useControlled-D8VzRSH-.js";import"./useIsoLayoutEffect-D-e6sDfw.js";import"./useRenderElement-HJJlASpx.js";import"./CompositeList-cB9wrzOK.js";import"./useCompositeListItem-aFIm_xVo.js";import"./useBaseUiId-ClTkTujT.js";import"./reason-parts-BgEWQaqm.js";import"./useCollapsiblePanel-C1pcmj2H.js";import"./useTransitionStatus-8RXFzGdB.js";import"./useAnimationFrame-93VAhs9T.js";import"./useOnMount-C1dheb-X.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Ds-KvK0t.js";import"./useValueAsRef-ByjLnbNl.js";import"./useOpenChangeComplete-Dm6076-A.js";import"./index-274SXzC4.js";import"./index-BuxRfbHs.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Cp-qhn6C.js";import"./RadioGroup-DbQEmJC2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DDl8Z8Am.js";import"./CompositeRoot-QlvF1NJn.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BZi2DdLR.js";import"./CompositeItem-D61Vu50U.js";import"./useCompositeItem-BYfBCxwh.js";import"./FieldItemContext-OG5x5fFK.js";import"./useAriaLabelledBy-j_Lp9FLL.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CMmeT5W5.js";import"./radio-group-dPiCrWre.js";/* empty css                 */import"./check-7xtMvzlD.js";import"./circle-Bkx45Amp.js";import"./RadioIndicator-CoUQjUWI.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
