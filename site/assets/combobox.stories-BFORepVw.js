import{j as e,r as _}from"./iframe-XsTk5F-n.js";import{C as R,a as u,b as T,c as I,d as z,e as P,f as s,g as M,h as N,i as V,j as W,k as q,l as $,m as K}from"./combobox-BVGyrPDh.js";import{i as U}from"./input-sizes-Ca1GUdUz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BKXQ57bW.js";import"./x-DQUlPVOX.js";import"./createLucideIcon-D1NMEdAH.js";import"./useRender-D7VMPl2X.js";import"./useRenderElement-BGum_07c.js";import"./search-CxXpwkJf.js";import"./input-CQIaJV_6.js";import"./Input-4Iy7zJ4o.js";import"./useIsoLayoutEffect-CirTU0n9.js";import"./useTimeout-BZgI-gHG.js";import"./useOnMount-CrP3Y-1O.js";import"./useSetFieldFocused-CygB43m-.js";import"./useBaseUiId-SxLnJoyx.js";import"./reason-parts-B4Df-Ks3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BcGDfJJN.js";import"./floating-BNEmHnI0.js";import"./check-944agExq.js";import"./chevron-down-DSolAewo.js";import"./useControlled-ClImJ8rj.js";import"./ListboxSeparator-DD_iDggL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Cx7Mfkfm.js";import"./useOpenChangeComplete-QeLdDpzL.js";import"./index-3_0ffx3W.js";import"./index-CEK8MzIC.js";import"./useAnimationFrame-Dxhq4hUK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BX2DiXwg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-eOoa38Q3.js";import"./with-selector-Yb1uLbqL.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-nXfd3m1d.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-C7nh55wq.js";import"./getHighlightReason-hWEsKrGP.js";import"./getPseudoElementBounds-DUzDm2LL.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DFYJnpFp.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BsiT_L9X.js";import"./DirectionContext-BFLsdKG4.js";import"./useTypeahead-yO-8Flwg.js";import"./CompositeList-BHakvaIb.js";import"./useCompositeListItem-CGGrqL6W.js";import"./useButton-BcCgx7BY.js";import"./inertValue-D27p_Oxp.js";import"./usePositioner-BU32Sutm.js";import"./useAnchoredPopupScrollLock-B_L2-exP.js";import"./useInitialLiveRegionTextMutation-B51J5kFB.js";const{expect:l,userEvent:E,waitFor:F,within:r}=__STORYBOOK_MODULE_TEST__,Y=["Apple","Banana","Cherry","Grape","Mango","Pear"],A=["Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season",...Array.from({length:59},(t,a)=>`Ingredient ${a+1}`)];function J(){return e.jsx(I,{children:t=>e.jsx(s,{value:t,children:t},t)})}function Q({size:t,disabled:a,multiple:o,invalid:n,placement:c,valueLayout:i,width:g,defaultOpen:p,defaultInputValue:S,items:d}){const m=n||void 0,b=c==="input"&&!o;return e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-field",children:e.jsxs(R,{items:d,multiple:o,disabled:a,defaultOpen:p,defaultInputValue:S,defaultValue:o?[d[0],d[2]]:void 0,children:[b?e.jsx(u,{"aria-label":"Ingredient",placeholder:"Search ingredients",size:t,"aria-invalid":m}):e.jsx(N,{"aria-label":"Ingredient",size:t,"aria-invalid":m,valueLayout:i,children:e.jsx(V,{placeholder:"Pick ingredients"})}),e.jsxs(T,{width:g,children:[!b&&e.jsx(u,{"aria-label":"Search ingredients",placeholder:"Search",size:"small"}),e.jsx(W,{children:"No ingredients found"}),e.jsx(J,{})]})]})})})}const it={title:"Design System Package/Combobox",parameters:{layout:"fullscreen"},args:{size:"medium",disabled:!1,multiple:!1,invalid:!1,placement:"input",valueLayout:"single-line",width:"default",defaultOpen:!1,items:Y},argTypes:{size:{control:"inline-radio",options:U},disabled:{control:"boolean"},multiple:{control:"boolean"},invalid:{control:"boolean"},placement:{control:"inline-radio",options:["input","popup"]},valueLayout:{control:"inline-radio",options:["single-line","multiline"],if:{arg:"placement",eq:"popup"}},width:{control:"inline-radio",options:["default","search"]},defaultOpen:{table:{disable:!0}},defaultInputValue:{table:{disable:!0}},items:{table:{disable:!0}}},render:t=>e.jsx(Q,{...t})},h={},x={args:{defaultOpen:!0}},f={args:{defaultOpen:!0,placement:"popup",multiple:!0}},O={name:A[0],metadata:"Supplier catalogue · Cold extraction, first harvest, single-estate production"},L={name:"Oat protein concentrate with a high fibre content for plant-based beverages and baking",metadata:"Organisation ingredient · Product reference OATPROTEINCONCENTRATEHIGHPROTEINHIGHFIBRE2026"},D=[{name:"Chickpea flour"},{name:"Brown rice flour",metadata:"Organization ingredient · BRF-204"},O,L];function k({item:t}){return e.jsxs("span",{children:[e.jsx("span",{children:t.name}),t.metadata&&e.jsx("span",{className:"pf-combobox-story-metadata",children:t.metadata})]})}function H({size:t,defaultValue:a,defaultOpen:o=!1}){return e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-review-field",children:e.jsxs(R,{items:D,defaultValue:a,defaultOpen:o,itemToStringLabel:n=>n.name,children:[e.jsx(N,{"aria-label":"Ingredient",size:t,valueLayout:"multiline",children:e.jsx(V,{children:n=>n?e.jsx(k,{item:n}):"Pick an ingredient"})}),e.jsxs(T,{width:"search",children:[e.jsx(u,{"aria-label":"Search ingredients",placeholder:"Search ingredients"}),e.jsx(I,{children:n=>e.jsx(s,{value:n,children:e.jsx(k,{item:n})},n.name)})]})]})})})}const w={parameters:{controls:{include:["size"]},docs:{description:{story:"Select an ingredient with metadata to see the field grow. The search popup opens at 400px for this compact field when space permits. Resize the viewport to check the narrower layout."}}},render:({size:t})=>e.jsx(H,{size:t,defaultValue:D[0]}),play:async({canvasElement:t})=>{const a=r(t).getByRole("combobox",{name:"Ingredient"}),o=r(t.ownerDocument.body),n=a.getBoundingClientRect().height;await E.click(a),await E.type(await o.findByRole("combobox",{name:"Search ingredients"}),"Brown"),await o.findByRole("option",{name:/^Brown rice flour/}),await E.keyboard("{ArrowDown}{Enter}");const c=await r(a).findByText("Organization ingredient · BRF-204");if(await F(()=>l(a).toHaveFocus()),n>0){const i=a.getBoundingClientRect();await l(i.height).toBeGreaterThanOrEqual(n),await l(c.getBoundingClientRect().bottom).toBeLessThanOrEqual(i.bottom)}}},y={parameters:{controls:{include:["size"]},docs:{description:{story:"Long ingredient names and details wrap inside the search popup, including the checked option. The field keeps its own width."}}},render:({size:t})=>e.jsx(H,{size:t,defaultValue:O,defaultOpen:!0}),play:async({canvasElement:t})=>{const o=await r(t.ownerDocument.body).findByRole("listbox"),n=r(o).getByRole("option",{selected:!0}),c=[r(n).getByText(O.name),r(o).getByText(L.name)],i=r(o).getByText(L.metadata);await l(r(n).getByText(O.metadata)).toBeVisible();const g=r(t).getByRole("combobox",{name:"Ingredient"}),p=o.closest(".pf-combobox-popup");p&&g.clientWidth>0&&await F(()=>{const S=parseFloat(getComputedStyle(p).getPropertyValue("--available-width")),d=Math.min(S,Math.max(400,g.getBoundingClientRect().width));l(p.getBoundingClientRect().width).toBeCloseTo(d,0);const m=t.ownerDocument.createRange();for(const b of c)m.selectNodeContents(b),l(m.getClientRects().length).toBeGreaterThan(1);l(i.scrollWidth).toBeLessThanOrEqual(i.clientWidth+1)})}},C={args:{defaultOpen:!0,defaultInputValue:"zzz"}},v={args:{defaultOpen:!0,items:A}},B={render:({size:t})=>e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-field",children:e.jsxs(R,{defaultOpen:!0,children:[e.jsx(u,{"aria-label":"Ingredient",placeholder:"Search ingredients",size:t}),e.jsx(T,{children:e.jsxs(I,{children:[e.jsxs(z,{children:[e.jsx(P,{children:"Fruit"}),e.jsx(s,{value:"Apple",children:"Apple"}),e.jsx(s,{value:"Pear",children:"Pear"})]}),e.jsx(M,{}),e.jsxs(z,{children:[e.jsx(P,{children:"Berries"}),e.jsx(s,{value:"Cherry",children:"Cherry"}),e.jsx(s,{value:"Grape",disabled:!0,children:"Grape"})]})]})})]})})})},G=["Sensory panel","Texture","Taste"];function X(){const[t,a]=_.useState(G.slice(0,2));return e.jsxs(R,{multiple:!0,value:t,onValueChange:a,items:G,children:[e.jsxs(q,{size:"small",appearance:"borderless",children:[t.map(o=>e.jsxs($,{children:[o,e.jsx(K,{label:`Remove ${o}`})]},o)),e.jsx(u,{"aria-label":"Tags",placeholder:"Add a tag…"})]}),e.jsx(T,{children:e.jsx(I,{children:o=>e.jsx(s,{value:o,children:o},o)})})]})}const j={render:()=>e.jsx(X,{}),parameters:{controls:{disable:!0}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:"{}",...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    placement: "popup",
    multiple: true
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["size"]
    },
    docs: {
      description: {
        story: "Select an ingredient with metadata to see the field grow. The search popup opens at 400px for this compact field when space permits. Resize the viewport to check the narrower layout."
      }
    }
  },
  render: ({
    size
  }) => <ReviewPicker size={size} defaultValue={reviewIngredients[0]} />,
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
      name: /^Brown rice flour/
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
}`,...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["size"]
    },
    docs: {
      description: {
        story: "Long ingredient names and details wrap inside the search popup, including the checked option. The field keeps its own width."
      }
    }
  },
  render: ({
    size
  }) => <ReviewPicker size={size} defaultValue={oliveOil} defaultOpen />,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const list = await page.findByRole("listbox");
    const checkedOption = within(list).getByRole("option", {
      selected: true
    });
    const names = [within(checkedOption).getByText(oliveOil.name), within(list).getByText(oatProtein.name)];
    const details = within(list).getByText(oatProtein.metadata);
    await expect(within(checkedOption).getByText(oliveOil.metadata)).toBeVisible();
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Ingredient"
    });
    const popup = list.closest(".pf-combobox-popup");
    if (popup && trigger.clientWidth > 0) {
      // The portable story runner has no layout. In Storybook, measure the real portal.
      await waitFor(() => {
        const available = parseFloat(getComputedStyle(popup).getPropertyValue("--available-width"));
        const expected = Math.min(available, Math.max(400, trigger.getBoundingClientRect().width));
        expect(popup.getBoundingClientRect().width).toBeCloseTo(expected, 0);
        const range = canvasElement.ownerDocument.createRange();
        for (const name of names) {
          range.selectNodeContents(name);
          expect(range.getClientRects().length).toBeGreaterThan(1);
        }
        expect(details.scrollWidth).toBeLessThanOrEqual(details.clientWidth + 1);
      });
    }
  }
}`,...y.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    defaultInputValue: "zzz"
  }
}`,...C.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    items: longList
  }
}`,...v.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <BorderlessTagsExample />,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...j.parameters?.docs?.source}}};const st=["Playground","Open","PopupSearch","IngredientReview","PopupSearchMultiline","Empty","LongList","WithGroups","BorderlessTags"];export{j as BorderlessTags,C as Empty,w as IngredientReview,v as LongList,x as Open,h as Playground,f as PopupSearch,y as PopupSearchMultiline,B as WithGroups,st as __namedExportsOrder,it as default};
