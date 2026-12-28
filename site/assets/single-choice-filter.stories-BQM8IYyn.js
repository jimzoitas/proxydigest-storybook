import{j as i,r as m}from"./iframe-BUjDPVnK.js";import{S as l,F as p}from"./single-choice-filter-D91jws2y.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-s5k2MHXK.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DG6LN1B3.js";import"./createLucideIcon-rKKatfk3.js";import"./AccordionPanel-B6ddSp4Z.js";import"./useControlled-l-1TLGTc.js";import"./useIsoLayoutEffect-DkcCDjby.js";import"./useRenderElement-BB_tIBlD.js";import"./CompositeList-CzjNiKgg.js";import"./useCompositeListItem-Czkd5YAx.js";import"./useBaseUiId-Bq6FeMr2.js";import"./reason-parts-YkHRL53g.js";import"./useCollapsiblePanel-dMn5-cCP.js";import"./useTransitionStatus-CoTFTGoj.js";import"./useAnimationFrame-DiudNHzI.js";import"./useOnMount-BbywSjt7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BKyPMRSh.js";import"./useValueAsRef-DRMg7m6a.js";import"./useOpenChangeComplete-D1Jtw7Xz.js";import"./index-CBr4ytjA.js";import"./index-Dc6qZ_wj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CR1MAiBA.js";import"./RadioGroup-DEd7P0xk.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CwO9jAP6.js";import"./CompositeRoot-UvMdruiw.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-D1GEGLmD.js";import"./CompositeItem-YmLBrfqP.js";import"./useCompositeItem-Ceg2kAR3.js";import"./FieldItemContext-DooiINS8.js";import"./useAriaLabelledBy-DScdk6nB.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BT8uE3ku.js";import"./radio-group-DuaacIkW.js";/* empty css                 */import"./check-DjZ69D-s.js";import"./circle-DeTa6CMP.js";import"./RadioIndicator-B7o9EiF4.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
