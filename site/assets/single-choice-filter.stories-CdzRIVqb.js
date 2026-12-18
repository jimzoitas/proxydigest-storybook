import{j as i,r as m}from"./iframe-BpFKmz7z.js";import{S as l,F as p}from"./single-choice-filter-BonlMwTu.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DWaQ4rnD.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DgCYgmX1.js";import"./createLucideIcon-BDbBdcHb.js";import"./AccordionPanel-C9NYW-0w.js";import"./useControlled-CCrBeDcV.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./useRenderElement-BMpKdsTn.js";import"./CompositeList-gARvITnx.js";import"./useCompositeListItem-Dj5Bg2Uo.js";import"./useBaseUiId-CBfEQRG-.js";import"./reason-parts-BymtMScj.js";import"./useCollapsiblePanel-fcZnrPZn.js";import"./useTransitionStatus-BbSL-QeV.js";import"./useAnimationFrame-CvOhL4WE.js";import"./useOnMount-Mi5DRSMw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Ck53_DJh.js";import"./useValueAsRef-DYOmnyV6.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-WPJiEmu4.js";import"./RadioGroup-Q9A2dN3z.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-aPyELQ3q.js";import"./CompositeRoot-yg3xGbQS.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DSKI1vgP.js";import"./CompositeItem-BW0ORl64.js";import"./useCompositeItem-B5muK9i_.js";import"./FieldItemContext-7JNAliEB.js";import"./useAriaLabelledBy-BDli_J4C.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-xSxq7zk2.js";import"./radio-group-DRPtvPvr.js";/* empty css                 */import"./check-DPBHXsiY.js";import"./circle-DeUygaim.js";import"./RadioIndicator-B3mVB2Ak.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
