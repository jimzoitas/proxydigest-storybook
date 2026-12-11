import{j as e}from"./iframe-zfeMCeQO.js";import{C as v,a as O,b as R,c as w,d as u,e as y,f as n,g as B,h as S,i as T,j as N}from"./combobox-BbA5pbpW.js";import{i as P}from"./input-sizes-Ca1GUdUz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CgpqBulm.js";import"./createLucideIcon-LTe-CWuo.js";import"./floating-BNEmHnI0.js";import"./search-CK5ldW_3.js";import"./input-C3_a8khj.js";import"./Input-Dhff33EN.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./useRenderElement-B6WIWWUA.js";import"./useTimeout-DBmYEyHS.js";import"./useOnMount-CDOjrfi0.js";import"./useSetFieldFocused-C7oShL7-.js";import"./useBaseUiId-0ZuXUbBo.js";import"./reason-parts-B5PhrFQh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Cgv0m62H.js";import"./check-BOw2yYYC.js";import"./getPseudoElementBounds-DSKqpyik.js";import"./serializeValue-B8e3iXO-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./constants-BV1HYWpt.js";import"./useControlled-DZUA5LKl.js";import"./ListboxSeparator-BzpMQ0Xi.js";import"./FloatingRootStore-DAwZeNL5.js";import"./useOpenChangeComplete-C7-6S9NG.js";import"./index-DQ7cSNtn.js";import"./index-DgfIOGks.js";import"./useAnimationFrame-C2KrDMnx.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CINsi6-p.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./owner-CvMgaIeV.js";import"./index-DcJZltjV.js";import"./with-selector-C6bsjJA2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DV1Gu-C7.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-75i4NIWf.js";import"./getHighlightReason-BvS6M3nr.js";import"./filter-DHPv3hyU.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-r3akDqz5.js";import"./DirectionContext-BPYVrXcp.js";import"./useTypeahead-D0M8nQiL.js";import"./useButton-CaWK90hu.js";import"./inertValue-C3XFVP4-.js";import"./usePositioner-Df7FwWqt.js";import"./useAnchoredPopupScrollLock-S9Fja9QF.js";import"./CompositeList-By54SWx-.js";import"./useCompositeListItem-CXrT60E3.js";import"./useInitialLiveRegionTextMutation-pnhtzN57.js";const{expect:h,userEvent:f,waitFor:k,within:C}=__STORYBOOK_MODULE_TEST__,F=["Apple","Banana","Cherry","Grape","Mango","Pear"],V=["Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season",...Array.from({length:59},(r,o)=>`Ingredient ${o+1}`)];function _(){return e.jsx(y,{children:r=>e.jsx(n,{value:r,children:r},r)})}function A({size:r,disabled:o,multiple:t,invalid:a,placement:g,valueLayout:i,width:z,defaultOpen:E,defaultInputValue:G,items:x}){const j=a||void 0,I=g==="input"&&!t;return e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-field",children:e.jsxs(v,{items:x,multiple:t,disabled:o,defaultOpen:E,defaultInputValue:G,defaultValue:t?[x[0],x[2]]:void 0,children:[I?e.jsx(u,{"aria-label":"Ingredient",placeholder:"Search ingredients",size:r,"aria-invalid":j}):e.jsx(O,{"aria-label":"Ingredient",size:r,"aria-invalid":j,valueLayout:i,children:e.jsx(R,{placeholder:"Pick ingredients"})}),e.jsxs(w,{width:z,children:[!I&&e.jsx(u,{"aria-label":"Search ingredients",placeholder:"Search",size:"small"}),e.jsx(N,{children:"No ingredients found"}),e.jsx(_,{})]})]})})})}const We={title:"Design System Package/Combobox",parameters:{layout:"fullscreen"},args:{size:"medium",disabled:!1,multiple:!1,invalid:!1,placement:"input",valueLayout:"single-line",width:"default",defaultOpen:!1,items:F},argTypes:{size:{control:"inline-radio",options:P},disabled:{control:"boolean"},multiple:{control:"boolean"},invalid:{control:"boolean"},placement:{control:"inline-radio",options:["input","popup"]},valueLayout:{control:"inline-radio",options:["single-line","multiline"],if:{arg:"placement",eq:"popup"}},width:{control:"inline-radio",options:["default","search"]},defaultOpen:{table:{disable:!0}},defaultInputValue:{table:{disable:!0}},items:{table:{disable:!0}}},render:r=>e.jsx(A,{...r})},s={},l={args:{defaultOpen:!0}},m={args:{defaultOpen:!0,placement:"popup",multiple:!0}},L=[{name:"Chickpea flour"},{name:"Brown rice flour",metadata:"Organization ingredient · BRF-204"}],p={parameters:{controls:{include:["size"]},docs:{description:{story:"Select an ingredient with metadata to see the field grow. The search popup uses its 400px minimum when space is available. Resize the viewport to check the narrower layout."}}},render:({size:r})=>e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-review-field",children:e.jsxs(v,{items:L,defaultValue:L[0],itemToStringLabel:o=>o.name,children:[e.jsx(O,{"aria-label":"Ingredient",size:r,valueLayout:"multiline",children:e.jsx(R,{children:o=>o?e.jsxs(e.Fragment,{children:[o.name,o.metadata&&e.jsx("span",{className:"pf-combobox-story-metadata",children:o.metadata})]}):"Pick an ingredient"})}),e.jsxs(w,{width:"search",children:[e.jsx(u,{"aria-label":"Search ingredients",placeholder:"Search ingredients"}),e.jsx(y,{children:o=>e.jsx(n,{value:o,children:o.name},o.name)})]})]})})}),play:async({canvasElement:r})=>{const o=C(r).getByRole("combobox",{name:"Ingredient"}),t=C(r.ownerDocument.body),a=o.getBoundingClientRect().height;await f.click(o),await f.type(await t.findByRole("combobox",{name:"Search ingredients"}),"Brown"),await t.findByRole("option",{name:"Brown rice flour"}),await f.keyboard("{ArrowDown}{Enter}");const g=await C(o).findByText("Organization ingredient · BRF-204");if(await k(()=>h(o).toHaveFocus()),a>0){const i=o.getBoundingClientRect();await h(i.height).toBeGreaterThanOrEqual(a),await h(g.getBoundingClientRect().bottom).toBeLessThanOrEqual(i.bottom)}}},c={args:{defaultOpen:!0,defaultInputValue:"zzz"}},d={args:{defaultOpen:!0,items:V}},b={render:({size:r})=>e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-field",children:e.jsxs(v,{defaultOpen:!0,children:[e.jsx(u,{"aria-label":"Ingredient",placeholder:"Search ingredients",size:r}),e.jsx(w,{children:e.jsxs(y,{children:[e.jsxs(B,{children:[e.jsx(S,{children:"Fruit"}),e.jsx(n,{value:"Apple",children:"Apple"}),e.jsx(n,{value:"Pear",children:"Pear"})]}),e.jsx(T,{}),e.jsxs(B,{children:[e.jsx(S,{children:"Berries"}),e.jsx(n,{value:"Cherry",children:"Cherry"}),e.jsx(n,{value:"Grape",disabled:!0,children:"Grape"})]})]})})]})})})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    placement: "popup",
    multiple: true
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["size"]
    },
    docs: {
      description: {
        story: "Select an ingredient with metadata to see the field grow. The search popup uses its 400px minimum when space is available. Resize the viewport to check the narrower layout."
      }
    }
  },
  render: ({
    size
  }) => <div className="pf-combobox-story-frame">
      <div className="pf-combobox-story-review-field">
        <Combobox items={reviewIngredients} defaultValue={reviewIngredients[0]} itemToStringLabel={item => item.name}>
          <ComboboxTrigger aria-label="Ingredient" size={size} valueLayout="multiline">
            <ComboboxValue>
              {(item: ReviewIngredient | null) => item ? <>
                    {item.name}
                    {item.metadata && <span className="pf-combobox-story-metadata">
                        {item.metadata}
                      </span>}
                  </> : "Pick an ingredient"}
            </ComboboxValue>
          </ComboboxTrigger>
          <ComboboxContent width="search">
            <ComboboxInput aria-label="Search ingredients" placeholder="Search ingredients" />
            <ComboboxList>
              {(item: ReviewIngredient) => <ComboboxItem key={item.name} value={item}>
                  {item.name}
                </ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Ingredient"
    });
    const page = within(canvasElement.ownerDocument.body);
    const singleLineHeight = trigger.getBoundingClientRect().height;
    await userEvent.click(trigger);
    await userEvent.type(await page.findByRole("combobox", {
      name: "Search ingredients"
    }), "Brown");
    await page.findByRole("option", {
      name: "Brown rice flour"
    });
    await userEvent.keyboard("{ArrowDown}{Enter}");
    const metadata = await within(trigger).findByText("Organization ingredient · BRF-204");
    await waitFor(() => expect(trigger).toHaveFocus());
    if (singleLineHeight > 0) {
      const field = trigger.getBoundingClientRect();
      await expect(field.height).toBeGreaterThanOrEqual(singleLineHeight);
      await expect(metadata.getBoundingClientRect().bottom).toBeLessThanOrEqual(field.bottom);
    }
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    defaultInputValue: "zzz"
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    items: longList
  }
}`,...d.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-combobox-story-frame">
      <div className="pf-combobox-story-field">
        <Combobox defaultOpen>
          <ComboboxInput aria-label="Ingredient" placeholder="Search ingredients" size={size} />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxGroup>
                <ComboboxGroupLabel>Fruit</ComboboxGroupLabel>
                <ComboboxItem value="Apple">Apple</ComboboxItem>
                <ComboboxItem value="Pear">Pear</ComboboxItem>
              </ComboboxGroup>
              <ComboboxSeparator />
              <ComboboxGroup>
                <ComboboxGroupLabel>Berries</ComboboxGroupLabel>
                <ComboboxItem value="Cherry">Cherry</ComboboxItem>
                <ComboboxItem value="Grape" disabled>
                  Grape
                </ComboboxItem>
              </ComboboxGroup>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
}`,...b.parameters?.docs?.source}}};const Ke=["Playground","Open","PopupSearch","IngredientReview","Empty","LongList","WithGroups"];export{c as Empty,p as IngredientReview,d as LongList,l as Open,s as Playground,m as PopupSearch,b as WithGroups,Ke as __namedExportsOrder,We as default};
